import { requireRole } from '../../middleware/validation';

export const doctorResolvers = {
    Query: {
        getDoctorsBySpecialization: async (_source: any, args: any, context: any) => {
            const session = context.driver.session();
            try {
                const result = await session.run(
                    "MATCH (d:Doctor)-[:BELONGS_TO]->(dept:Department) WHERE d.specialization = $spec RETURN d",
                    { spec: args.specialization }
                );
                return result.records.map((r: any) => r.get('d').properties);
            } finally {
                await session.close();
            }
        },

        getAllDoctorsWithDepartment: async (_source: any, _args: any, context: any) => {
            const session = context.driver.session();
            try {
                const result = await session.run(
                    "MATCH (d:Doctor)-[:BELONGS_TO]->(dept:Department) RETURN d"
                );
                return result.records.map((r: any) => r.get('d').properties);
            } finally {
                await session.close();
            }
        }
    },
    Mutation: {
        createDoctor: async (_source: any, args: any, context: any) => {
            requireRole(context.user, ['ADMIN']);
            const session = context.driver.session();
            try {
                const check = await session.run("MATCH (d:Doctor {licenseNumber: $license}) RETURN d", { license: args.licenseNumber });
                if (check.records.length > 0) {
                    throw new Error("License number already exists!");
                }

                const result = await session.run(
                    "MATCH (dept:Department {id: $deptId}) " +
                    "CREATE (d:Doctor { id: randomUUID(), firstName: $firstName, lastName: $lastName, specialization: $specialization, licenseNumber: $licenseNumber }) " +
                    "CREATE (d)-[:BELONGS_TO]->(dept) RETURN d",
                    {
                        firstName: args.firstName,
                        lastName: args.lastName,
                        specialization: args.specialization,
                        licenseNumber: args.licenseNumber,
                        deptId: args.departmentId
                    }
                );
                return result.records[0].get('d').properties;
            } finally {
                await session.close();
            }
        }
    }
};
