import { IRequestInterpreter } from '@graphql/resolvers/utils/RequestInterpreter';

interface ISetHello {
  input: {
    stg: string;
  };
}

interface IRequestSetHello extends IRequestInterpreter {
  args?: ISetHello;
}

export default function SetHello({ context, args }: IRequestSetHello) {
  console.log('running setHello service');
  return {
    stg: `Setting hello world! / your string is: ${args?.input?.stg} / your token is: ${context?.user?.token}`,
  };
}
