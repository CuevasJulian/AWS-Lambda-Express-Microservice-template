import { gql } from 'apollo-server-express';
import hello from './schemas/hello';

export default function TypeDefs() {
  function buildDefs() {
    const rootDefs = gql`
      type Query {
        root: String
      }

      type Mutation {
        root: String
      }
    `;
    return [rootDefs, hello];
  }
  return { buildDefs };
}
