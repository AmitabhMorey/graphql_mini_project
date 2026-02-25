import { patientResolvers } from '../modules/patient/resolvers';
import { doctorResolvers } from '../modules/doctor/resolvers';
import { departmentResolvers } from '../modules/department/resolvers';
import { appointmentResolvers } from '../modules/appointment/resolvers';
import { medicalRecordResolvers } from '../modules/medicalRecord/resolvers';

// Merge resolvers
export const resolvers = {
    Query: {
        ...patientResolvers.Query,
        ...doctorResolvers.Query,
        ...departmentResolvers.Query,
        ...appointmentResolvers.Query,
        ...medicalRecordResolvers.Query,
    },
    Mutation: {
        ...patientResolvers.Mutation,
        ...doctorResolvers.Mutation,
        ...appointmentResolvers.Mutation,
        ...medicalRecordResolvers.Mutation,
    },
    Subscription: {
        ...appointmentResolvers.Subscription,
    }
};
