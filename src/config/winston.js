import winston from 'winston';
import { config } from 'dotenv';

config();

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const env = process.env.NODE_ENV || 'development';

const level = () => {
  const isDevelopment = env === 'development';
  return isDevelopment ? 'debug' : 'warn';
};

const colors = {
  error: 'bold white redBG',
  warn: 'bold white yellowBG',
  info: 'white greenBG',
  http: 'white magentaBG',
  debug: 'italic cyan',
};

winston.addColors(colors);

// Ignore log messages if they have { private: true }
const ignorePrivate = winston.format((info, opts) => {
  if (info.private) {
    return false;
  }
  return info;
});

const format = winston.format.combine(
  winston.format.timestamp({ format: 'DD-MM-YYYY HH:mm:ss:ms' }),
  winston.format.colorize({ all: true }),
  winston.format.align(),
  winston.format.prettyPrint(),
  ignorePrivate(),
  winston.format.json(),
  winston.format.printf(
    (info) => `[${info.timestamp}] [${info.level}]: ${info.message}`
  )
);

const transports = [
  new winston.transports.Console({
    handleExceptions: true,
    json: false,
    colorize: true,
  }),
  new winston.transports.File({
    filename: './logs/error.log',
    level: 'error',
  }),
  new winston.transports.File({
    filename: './logs/warn.log',
    level: 'warn',
  }),
  new winston.transports.File({
    filename: './logs/http.log',
    level: 'http',
  }),
  new winston.transports.File({
    filename: './logs/combined.log',
  }),
];

const exceptionHandlers = [
  new winston.transports.File({ filename: './logs/exceptions.log' }),
];

const Logger = winston.createLogger({
  level: level(),
  levels,
  format,
  defaultMeta: { service: 'user-service' },
  exceptionHandlers: exceptionHandlers,
  transports,
});

export default Logger;
