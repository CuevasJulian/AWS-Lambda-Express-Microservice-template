import hello from '@services/hello/hello';
import setHello from '@services/hello/setHello';
import { RequestInterpreter } from './utils/RequestInterpreter';

export default function Hello() {
  const buildResolvers = () => ({
    Query: {
      hello: RequestInterpreter({ callback: hello, isPrivate: false }),
    },
    Mutation: {
      setHello: RequestInterpreter({ callback: setHello, isPrivate: true }),
    },
  });

  return { buildResolvers };
}
