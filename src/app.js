import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from 'dotenv';
import Logger from './config/winston';
import morganMiddleware from './config/morganMiddleware';
import initRoutes from './routes/_index';

config();

const isDev = process.env.NODE_ENV === 'development';
const isProd = process.env.NODE_ENV === 'production';

const apiLimiter = rateLimit({
  windowMs: process.env.API_LIMITER_TIME,
  max: process.env.API_LIMITER_MAX,
  message:
    'Too many accounts created from this IP, please try again after a minute',
});

const app = express();

app.use('/', apiLimiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morganMiddleware);

initRoutes(app);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Folio application.' });
});

if (isDev) {
  const corsOptions = {
    origin: `http://localhost:${parseInt(process.env.PORT) + 1}`,
  };

  app.use(cors(corsOptions));
}

export default app;
