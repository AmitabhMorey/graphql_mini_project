export const doctorTypeDefs = `
  type Doctor @node {
    id: ID! @id
    firstName: String!
    lastName: String!
    specialization: String!
    licenseNumber: String!
    
    department: [Department!]! @relationship(type: "BELONGS_TO", direction: OUT)
    appointments: [Appointment!]! @relationship(type: "ASSIGNED_TO", direction: OUT)
    createdRecords: [MedicalRecord!]! @relationship(type: "CREATED", direction: OUT)
  }

  extend type Mutation @node {
    createDoctor(
      firstName: String!
      lastName: String!
      specialization: String!
      licenseNumber: String!
      departmentId: ID!
    ): Doctor!
  }

  extend type Query @node {
    getDoctorsBySpecialization(specialization: String!): [Doctor!]!
    getAllDoctorsWithDepartment: [Doctor!]!
  }
`;
