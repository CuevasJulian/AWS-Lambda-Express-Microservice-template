import DBConection from '@services/dbConection';
import { ExpressContext } from 'apollo-server-express';

export interface IAuthContext {
  ip?: string;
  agent?: string;
  user?: IAuthUser;
}

interface IAuthUser {
  id: number;
  token: string;
  device_id: number;
  device_token: string;
}
export default function Auth() {
  async function validateUserToken({
    req,
  }: ExpressContext): Promise<IAuthContext> {
    const bearerToken = req?.headers?.authorization
      ?.replace('Bearer', '')
      .trim();

    console.log({ bearerToken });

    const userAuth: IAuthContext = {
      ip: req?.ip || req?.headers?.host,
      agent: req?.headers?.['user-agent'],
      user: undefined,
    };

    if (!!bearerToken) {
      const userByToken = await DBConection().models.usuario.findOne({
        where: { token: bearerToken },
      });

      if (userByToken) {
        userAuth.user = {
          id: userByToken?.id!,
          token: bearerToken,
          device_id: 1,
          device_token: 'demo-device-token',
        };
      }
    }

    console.log({ userAuth });
    return userAuth;
  }

  return { validateUserToken };
}
