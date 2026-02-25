export const departmentResolvers = {
    Query: {
        getDepartmentsWithDoctors: async (_source: any, _args: any, context: any) => {
            const session = context.driver.session();
            try {
                const result = await session.run(
                    'MATCH (dept:Department) RETURN dept'
                );
                return result.records.map((r: any) => r.get('dept').properties);
            } finally {
                await session.close();
            }
        }
    }
};
