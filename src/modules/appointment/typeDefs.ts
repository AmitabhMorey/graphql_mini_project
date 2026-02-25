export const appointmentTypeDefs = `
  enum AppointmentStatus {
    scheduled
    completed
    cancelled
    no_show
  }

  type Appointment @node {
    id: ID! @id
    appointmentDate: String!
    status: AppointmentStatus! @default(value: scheduled)
    notes: String
    
    patient: [Patient!]! @relationship(type: "BOOKED", direction: IN)
    doctor: [Doctor!]! @relationship(type: "ASSIGNED_TO", direction: IN)
  }

  input CreateAppointmentInput {
    patientId: ID!
    doctorId: ID!
    appointmentDate: String!
    notes: String
  }

  type CreateAppointmentPayload {
    appointment: Appointment
  }

  extend type Mutation @node {
    createAppointment(input: CreateAppointmentInput!): CreateAppointmentPayload!
    
    updateAppointmentStatus(
      id: ID!
      status: AppointmentStatus!
    ): Appointment!
  }

  extend type Query @node {
    getDoctorAppointmentsByDate(doctorId: ID!, date: String!): [Appointment!]!
  }

  extend type Subscription @node {
    appointmentCreated: Appointment!
    appointmentStatusUpdated: Appointment!
  }
`;
