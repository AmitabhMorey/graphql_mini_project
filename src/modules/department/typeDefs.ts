export const departmentTypeDefs = `
  type Department @node {
    id: ID! @id
    name: String!
    building: String!
    floor: Int!
    
    doctors: [Doctor!]! @relationship(type: "BELONGS_TO", direction: IN)
  }

  extend type Mutation @node {
    createDepartment(
      name: String!
      building: String!
      floor: Int!
    ): Department!
  }

  extend type Query @node {
    getDepartmentsWithDoctors: [Department!]!
  }
`;
