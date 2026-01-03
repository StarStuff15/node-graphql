const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
  }
`;

let users = [
  { id: "1", name: "Red", email: "red@example.com" },
  { id: "2", name: "Green", email: "green@example.com" },
  { id: "3", name: "Blue", email: "blue@example.com" },
  { id: "4", name: "Violet", email: "violet@example.com" },
];

const resolvers = {
  Query: {
    users: () => users,
  },
  Mutation: {
    createUser: (_, { name, email }) => {
      const user = { id: String(users.length + 1), name, email };
      users.push(user);
      return user;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
