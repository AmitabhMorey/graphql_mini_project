export const medicalRecordTypeDefs = `
  type MedicalRecord @node {
    id: ID! @id
    diagnosis: String!
    prescription: String!
    recordDate: String!
    
    patient: [Patient!]! @relationship(type: "HAS_RECORD", direction: IN)
    doctor: [Doctor!]! @relationship(type: "CREATED", direction: IN)
  }

  input CreateMedicalRecordInput {
    patientId: ID!
    doctorId: ID!
    diagnosis: String!
    prescription: String!
  }

  type CreateMedicalRecordPayload {
    medicalRecord: MedicalRecord
  }

  extend type Mutation @node {
    createMedicalRecord(input: CreateMedicalRecordInput!): CreateMedicalRecordPayload!
  }

  extend type Query @node {
    getMedicalRecordsByPatient(patientId: ID!): [MedicalRecord!]!
  }
`;
