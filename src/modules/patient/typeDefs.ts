export const patientTypeDefs = `
  type Patient @node {
    id: ID! @id
    firstName: String!
    lastName: String!
    dateOfBirth: String!
    bloodType: String!
    phone: String!
    address: String!
    
    appointments: [Appointment!]! @relationship(type: "BOOKED", direction: OUT)
    medicalRecords: [MedicalRecord!]! @relationship(type: "HAS_RECORD", direction: OUT)
  }

  extend type Mutation @node {
    createPatient(
      firstName: String!
      lastName: String!
      dateOfBirth: String!
      bloodType: String!
      phone: String!
      address: String!
    ): Patient!
  }
`;
