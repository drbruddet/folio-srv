import http from 'http';
import { config } from 'dotenv';
import app from './app';
import Logger from './config/winston';
import './db/mongoose';

config();

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

process.on('uncaughtException', (error) => {
  Logger.error(`uncaught exception: ${error.message}`);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  Logger.error(err);
  Logger.error('Unhandled Rejection:', {
    name: err.name,
    message: err.message || err,
  });
  process.exit(1);
});

server.listen(PORT, () => {
  Logger.info(
    `server running on http://localhost:${PORT} in ${process.env.NODE_ENV} mode`
  );
});
