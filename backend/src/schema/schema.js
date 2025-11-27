const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  type Vaccine {
    id: ID!
    name: String!
    description: String!
    createdAt: String
  }

  input VaccineInput {
    name: String!
    description: String!
  }

  type Query {
    vaccines: [Vaccine]
    vaccine(id: ID!): Vaccine
  }

  type Mutation {
    createVaccine(input: VaccineInput!): Vaccine
    updateVaccine(id: ID!, input: VaccineInput!): Vaccine
    deleteVaccine(id: ID!): String
  }
`);
