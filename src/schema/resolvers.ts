import { patientResolvers } from '../modules/patient/resolvers';
import { doctorResolvers } from '../modules/doctor/resolvers';
import { departmentResolvers } from '../modules/department/resolvers';
import { appointmentResolvers } from '../modules/appointment/resolvers';
import { medicalRecordResolvers } from '../modules/medicalRecord/resolvers';

// Merge resolvers safely
export const resolvers = {
    Query: {
        ...(patientResolvers as any).Query,
        ...(doctorResolvers as any).Query,
        ...(departmentResolvers as any).Query,
        ...(appointmentResolvers as any).Query,
        ...(medicalRecordResolvers as any).Query,
    },
    Mutation: {
        ...(patientResolvers as any).Mutation,
        ...(doctorResolvers as any).Mutation,
        ...(appointmentResolvers as any).Mutation,
        ...(departmentResolvers as any).Mutation,
        ...(medicalRecordResolvers as any).Mutation,
    },
    Subscription: {
        ...(appointmentResolvers as any).Subscription,
    }
};
