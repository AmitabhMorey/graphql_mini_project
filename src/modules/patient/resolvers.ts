import { requireRole } from '../../middleware/validation';

export const patientResolvers = {
    Mutation: {
        createPatient: async (_source: any, args: any, context: any) => {
            // Receptionist or Admin can create patients
            requireRole(context.user, ['ADMIN', 'RECEPTIONIST']);
            const session = context.driver.session();
            try {
                const result = await session.run(
                    "CREATE (p:Patient { id: randomUUID(), firstName: $firstName, lastName: $lastName, dateOfBirth: $dateOfBirth, bloodType: $bloodType, phone: $phone, address: $address }) RETURN p",
                    args
                );
                return result.records[0].get('p').properties;
            } finally {
                await session.close();
            }
        }
    }
};
