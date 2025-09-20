import Models from '@models/index';
import { ModelStatic, Sequelize } from 'sequelize';
import Enviroments from '@utils/enviroments';
import { Usuario } from '@models/user';

let seqConection: Sequelize;

export interface IModels {
  usuario: ModelStatic<Usuario>;
}

interface IDBConection {
  conection: Sequelize;
  authenticate(): void;
  models: IModels;
}

export default function DBConection(): IDBConection {
  const { NAME_DB, USER_DB, PASS_DB, HOST_DB } = Enviroments();
  const { usuario } = Models;

  if (seqConection === undefined) {
    seqConection = new Sequelize(NAME_DB!, USER_DB!, PASS_DB, {
      host: HOST_DB,
      dialect: 'mysql',
      logging: false,
      pool: {
        max: 5,
        min: 0,
      },
    });
  }

  return {
    conection: seqConection,
    authenticate: async () => {
      try {
        await seqConection.authenticate();
        console.log('conected');
      } catch (exception) {
        console.log(exception);
      }
    },
    models: {
      usuario: usuario(seqConection),
    },
  };
}
