import { pubsub } from '../../subscriptions/pubsub';
import { requireRole } from '../../middleware/validation';

export const appointmentResolvers = {
    Query: {
        getDoctorAppointmentsByDate: async (_source: any, args: any, context: any) => {
            if (context.user?.role !== 'ADMIN' && (context.user?.role !== 'DOCTOR' || context.user?.id !== args.doctorId)) {
                throw new Error('Forbidden: Insufficient permissions');
            }
            const session = context.driver.session();
            try {
                const result = await session.run(
                    "MATCH (a:Appointment)<-[:ASSIGNED_TO]-(d:Doctor {id: $doctorId}) WHERE a.appointmentDate = $date RETURN a",
                    { doctorId: args.doctorId, date: args.date }
                );
                return result.records.map((r: any) => r.get('a').properties);
            } finally {
                await session.close();
            }
        }
    },
    Mutation: {
        createAppointment: async (_source: any, args: any, context: any) => {
            requireRole(context.user, ['ADMIN', 'RECEPTIONIST']);

            const session = context.driver.session();
            try {
                const input = args.input;
                const appointmentDate = new Date(input.appointmentDate);
                if (appointmentDate <= new Date()) {
                    throw new Error('Appointment must be scheduled for a future date.');
                }

                const check = await session.run(
                    "MATCH (a:Appointment)<-[:ASSIGNED_TO]-(d:Doctor {id: $doctorId}) WHERE a.appointmentDate = $date AND a.status <> 'cancelled' RETURN a",
                    { doctorId: input.doctorId, date: input.appointmentDate }
                );

                if (check.records.length > 0) {
                    throw new Error('Doctor is already booked at this time.');
                }

                const result = await session.run(
                    "MATCH (p:Patient {id: $patientId}), (d:Doctor {id: $doctorId}) CREATE (a:Appointment { id: randomUUID(), appointmentDate: $date, status: 'scheduled', notes: $notes }) CREATE (p)-[:BOOKED]->(a) CREATE (a)<-[:ASSIGNED_TO]-(d) RETURN a",
                    {
                        patientId: input.patientId,
                        doctorId: input.doctorId,
                        date: input.appointmentDate,
                        notes: input.notes || ''
                    }
                );

                const appointment = result.records[0].get('a').properties;
                pubsub.publish('APPOINTMENT_CREATED', { appointmentCreated: appointment });
                return { appointment };
            } finally {
                await session.close();
            }
        },
        updateAppointmentStatus: async (_source: any, args: any, context: any) => {
            requireRole(context.user, ['ADMIN', 'RECEPTIONIST', 'DOCTOR']);
            const session = context.driver.session();
            try {
                const check = await session.run("MATCH (a:Appointment {id: $id}) RETURN a.status AS status", { id: args.id });
                if (check.records.length === 0) throw new Error('Appointment not found.');

                const result = await session.run(
                    "MATCH (a:Appointment {id: $id}) SET a.status = $status RETURN a",
                    { id: args.id, status: args.status }
                );

                const appointment = result.records[0].get('a').properties;
                pubsub.publish('APPOINTMENT_STATUS_UPDATED', { appointmentStatusUpdated: appointment });
                return appointment;
            } finally {
                await session.close();
            }
        }
    },
    Subscription: {
        appointmentCreated: {
            // @ts-ignore
            subscribe: () => (pubsub as any).asyncIterator(['APPOINTMENT_CREATED'])
        },
        appointmentStatusUpdated: {
            // @ts-ignore
            subscribe: () => (pubsub as any).asyncIterator(['APPOINTMENT_STATUS_UPDATED'])
        }
    }
};
