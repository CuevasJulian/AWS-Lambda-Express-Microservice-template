require('dotenv').config();
import getEnvironments from '@utils/enviroments';
import ExpressServer from './src/expressServer';
import ApolloServer from './src/apolloServer';
import dbConection from '@services/dbConection';
import serverlessExpress from '@vendia/serverless-express';

const { PORT, isDevMode } = getEnvironments();

let serverlessExpressInstance: any;

async function setupLambdaFunction(event: any, context: any) {
  const { initServer } = ExpressServer();
  const { initApolloServer } = ApolloServer();
  const expressServer = initServer();
  const apolloServer = initApolloServer();

  await apolloServer.start();
  apolloServer.applyMiddleware({ app: expressServer, path: '/notifications' });

  serverlessExpressInstance = serverlessExpress({ app: expressServer });
  return serverlessExpressInstance(event, context);
}

function handler(event: any, context: any) {
  if (serverlessExpressInstance)
    return serverlessExpressInstance(event, context);

  return setupLambdaFunction(event, context);
}

async function initDevMove() {
  const { initServer } = ExpressServer();
  const { initApolloServer } = ApolloServer();
  dbConection().authenticate();
  const apolloServer = initApolloServer();

  const expressServer = initServer();

  await apolloServer.start();

  apolloServer.applyMiddleware({ app: expressServer, path: '/notifications' });
  expressServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`, apolloServer.graphqlPath);
  });
}

if (isDevMode) initDevMove();

module.exports.handler = handler;
