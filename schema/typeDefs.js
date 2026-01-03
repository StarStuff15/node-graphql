const { gql } = require("apollo-server");

const typeDefs = gql`
  scalar Upload

  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
  }

  type File {
    filename: String!
    mimetype: String!
    encoding: String!
    url: String!
  }

  type Query {
    users: [User!]!
    posts: [Post!]!
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
    createPost(title: String!, content: String!, authorId: ID!): Post!
    singleUpload(file: Upload!): File!
  }
`;

module.exports = typeDefs;

// const { gql } = require("apollo-server");

// const typeDefs = gql`
//   type User {
//     id: ID!
//     name: String!
//     email: String!
//     posts: [Post!]!
//   }

//   type Post {
//     id: ID!
//     title: String!
//     content: String!
//     author: User!
//   }

//   type Query {
//     users: [User!]!
//     posts: [Post!]!
//   }

//   type Mutation {
//     createUser(name: String!, email: String!): User!
//     createPost(title: String!, content: String!, authorId: ID!): Post!
//   }

//   scalar Upload

//   type File {
//     filename: String!
//     mimetype: String!
//     encoding: String!
//     url: String!
//   }

//   type Mutation {
//     singleUpload(file: Upload!): File!
//   }
// `;

// module.exports = typeDefs;
