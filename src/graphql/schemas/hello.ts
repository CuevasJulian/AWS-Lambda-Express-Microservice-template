import { gql } from 'apollo-server-express';

const hello = gql`
  type HelloObject {
    stg: String!
  }

  input HelloInput {
    stg: String!
  }

  extend type Query {
    hello: HelloObject
  }

  extend type Mutation {
    setHello(input: HelloInput!): HelloObject
  }
`;

export default hello;
