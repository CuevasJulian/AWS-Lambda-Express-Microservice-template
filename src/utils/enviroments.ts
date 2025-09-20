interface Environments {
  isDevMode: boolean;
  PORT: number | string;
  NAME_DB: string;
  USER_DB: string;
  PASS_DB: string;
  HOST_DB: string;
}

export default function getEnvironments(): Environments {
  const isDevMode = process.env.DEV_MODE === 'true';
  const PORT = process.env.PORT || 3000;
  const NAME_DB = process.env.NAME_DB || 'database';
  const USER_DB = process.env.USER_DB || 'user';
  const PASS_DB = process.env.PASS_DB || 'password';
  const HOST_DB = process.env.HOST_DB || 'localhost';

  return { isDevMode, PORT, NAME_DB, USER_DB, PASS_DB, HOST_DB };
}
