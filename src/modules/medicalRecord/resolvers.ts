import { requireRole } from '../../middleware/validation';

export const medicalRecordResolvers = {
    Mutation: {
        createMedicalRecord: async (_source: any, args: any, context: any) => {
            requireRole(context.user, ['ADMIN', 'DOCTOR']);
            const session = context.driver.session();
            try {
                const input = args.input;
                const result = await session.run(
                    "MATCH (p:Patient {id: $patientId}), (d:Doctor {id: $doctorId}) CREATE (m:MedicalRecord { id: randomUUID(), diagnosis: $diagnosis, prescription: $prescription, recordDate: $recordDate }) CREATE (p)-[:HAS_RECORD]->(m) CREATE (d)-[:CREATED]->(m) RETURN m",
                    {
                        patientId: input.patientId,
                        doctorId: input.doctorId,
                        diagnosis: input.diagnosis,
                        prescription: input.prescription,
                        recordDate: new Date().toISOString()
                    }
                );

                return { medicalRecord: result.records[0].get('m').properties };
            } finally {
                await session.close();
            }
        }
    },
    Query: {
        getMedicalRecordsByPatient: async (_source: any, args: any, context: any) => {
            requireRole(context.user, ['ADMIN', 'DOCTOR', 'RECEPTIONIST']);
            const session = context.driver.session();
            try {
                const result = await session.run(
                    "MATCH (p:Patient {id: $patientId})-[:HAS_RECORD]->(m:MedicalRecord) RETURN m",
                    { patientId: args.patientId }
                );
                return result.records.map((r: any) => r.get('m').properties);
            } finally {
                await session.close();
            }
        }
    }
};
