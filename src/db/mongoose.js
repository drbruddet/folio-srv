import mongoose from 'mongoose';
import { config } from 'dotenv';
import Logger from '../config/winston';

config();
const MONGO_URL = `mongodb://${process.env.DEV_DB_URL}/${process.env.DEV_DB_NAME}`;

// Removes the warning with promises
mongoose.Promise = global.Promise;

const options = {
  useCreateIndex: true,
  autoIndex: true,
  useNewUrlParser: true,
  useCreateIndex: true,
  useFindAndModify: false,
  useUnifiedTopology: true,
};

try {
  mongoose.connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
} catch (err) {
  mongoose.createConnection(MONGO_URL);
}

mongoose.connection
  .once('open', () => Logger.info('MongoDB is connected'))
  .on('error', (err) => {
    Logger.warn('MongoDB connection unsuccessful');
    Logger.warn(err);
  });
