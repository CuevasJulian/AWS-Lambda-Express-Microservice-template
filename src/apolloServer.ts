import { ApolloServer as apolloServer } from 'apollo-server-express';
import TypeDefs from '@graphql/typeDefs';
import Resolvers from '@graphql/resolvers';
import Auth from '@middleware/auth';

export default function ApolloServer() {
  const initApolloServer = () => {
    const { buildResolvers } = Resolvers();
    const { buildDefs } = TypeDefs();
    const { validateUserToken } = Auth();

    const server = new apolloServer({
      typeDefs: buildDefs(),
      resolvers: buildResolvers(),
      context: validateUserToken,
    });
    return server;
  };

  return { initApolloServer };
}
