import { Sequelize, DataTypes, ModelStatic, Model } from 'sequelize';

export interface Usuario extends Model {
  id: number;
  token: string;
}

export default function (sequelize: Sequelize): ModelStatic<Usuario> {
  return sequelize.define<Usuario>(
    'User', // <- table name
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      token: DataTypes.STRING,
    },
    {
      freezeTableName: true,
      timestamps: false,
    },
  );
}
