import { ApolloError } from 'apollo-server-express';

import { IAuthContext } from '@middleware/auth';

export interface IRequestInterpreter {
  parent?: any;
  args?: any;
  context?: IAuthContext;
  info?: any;
}

// eslint-disable-next-line no-unused-vars
type IRequest = (params: IRequestInterpreter) => any;

type TRequestInterpreter = {
  callback: IRequest;
  isPrivate?: boolean;
};

export function RequestInterpreter({
  callback,
  isPrivate = true,
}: TRequestInterpreter) {
  return (_parent: any, _args: any, _context: IAuthContext, _info: any) => {
    if (isPrivate && !_context?.user) return new ApolloError('Unauthorized');
    return callback({
      parent: _parent,
      args: _args,
      context: _context,
      info: _info,
    });
  };
}
