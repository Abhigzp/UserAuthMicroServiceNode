const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    age : Int!
    createdAt: String
    updatedAt: String
  }

  type Query {
    getAllUsers: [User]
  }

  type Mutation {
    createUser(name: String!, email: String! ,age: Int!): User
  }
`;

module.exports = typeDefs;