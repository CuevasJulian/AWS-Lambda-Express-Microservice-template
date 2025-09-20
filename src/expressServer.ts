import express from 'express';

export default function ExpressServer() {
  const initServer = () => {
    const app = express();
    return app;
  };

  return { initServer };
}
