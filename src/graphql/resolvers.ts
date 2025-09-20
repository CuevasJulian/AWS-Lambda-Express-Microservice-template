import Hello from './resolvers/hello';
export default function Resolvers() {
  const hello = Hello();
  const buildResolvers = () => {
    const helloResolvers = hello.buildResolvers();

    const resolvers = {
      Query: {
        ...helloResolvers.Query,
      },
      Mutation: {
        ...helloResolvers.Mutation,
      },
    };
    return { Query: resolvers.Query, Mutation: resolvers.Mutation };
  };

  return { buildResolvers };
}
