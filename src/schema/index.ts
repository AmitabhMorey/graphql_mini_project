import { patientTypeDefs } from '../modules/patient/typeDefs';
import { doctorTypeDefs } from '../modules/doctor/typeDefs';
import { departmentTypeDefs } from '../modules/department/typeDefs';
import { appointmentTypeDefs } from '../modules/appointment/typeDefs';
import { medicalRecordTypeDefs } from '../modules/medicalRecord/typeDefs';

const baseTypeDefs = `
  type Query {
    _empty: String
  }
  type Mutation {
    _empty: String
  }
  type Subscription {
    _empty: String
  }
`;

export const typeDefs = [
  baseTypeDefs,
  patientTypeDefs,
  doctorTypeDefs,
  departmentTypeDefs,
  appointmentTypeDefs,
  medicalRecordTypeDefs
];
