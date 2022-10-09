import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import validator from 'validator';
import bcrypt from 'bcrypt';
import Logger from '../config/winston';
import config from '../config/auth.config';
import Plan from './plan.model';
import Language from './language.model';
import Currency from './currency.model';
import { CryptoExchangeJson } from './cryptoExchange.model';
import { CryptoAddressJson } from './cryptoAddress.model';

const schemaOptions = {
  timestamps: true,
};

const THEME = [{ light: 'light' }, { dark: 'dark' }, { system: 'system' }];

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(parseInt(config.salt));
  return await bcrypt.hash(password, salt);
};

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'username is required'],
      minLength: [6, 'Username must be at least 6, got {VALUE}'],
      maxLength: [32, 'Username must be at most 32, got {VALUE}'],
      match: [/^[a-zA-Z0-9]+$/, 'is invalid'],
      trim: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      unique: true,
      validate: [validator.isEmail, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'password is required'],
      minlength: [6, 'Password must be at least 6, got {VALUE}'],
    },
    resetLink: {
      type: String,
      default: '',
    },
    isVerified: {
      type: Boolean,
      required: true,
      default: false,
    },
    isBanned: {
      type: Boolean,
      required: function () {
        return this.isVerified;
      },
      default: false,
    },
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
      immutable: true,
    },
    plan: {
      type: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
        required: function () {
          return this.isVerified;
        },
      },
      lastPayement: {
        type: Date,
        default: Date.now(),
      },
      payementModularity: {
        type: String,
        enum: ['MONTH', 'YEAR'],
        default: 'MONTH',
      },
    },
    preferences: {
      theme: {
        type: String,
        required: false,
        enum: THEME,
        default: THEME.system,
      },
      currency: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Currency',
        required: function () {
          return this.isVerified;
        },
      },
      language: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Language',
        required: function () {
          return this.isVerified;
        },
      },
      displayBTCvalues: {
        type: Boolean,
        required: false,
        default: true,
      },
    },
    accounts: {
      cryptoExchanges: [CryptoExchangeJson],
      cryptoAddresses: [CryptoAddressJson],
    },
  },
  schemaOptions
);

UserSchema.plugin(mongoosePaginate);

UserSchema.path('email').validate(
  async (email) => !(await mongoose.models.User.countDocuments({ email })),
  'Email Already Exist!'
);

UserSchema.path('username').validate(
  async (username) =>
    !(await mongoose.models.User.countDocuments({ username })),
  'UserName Already Exist!'
);

UserSchema.pre('validate', async function (next) {
  if (!this.plan.type) {
    try {
      const plan = await Plan.findOne({ code: 'FREE' }).exec();
      this.plan.type = plan._id;
    } catch (err) {
      return next(error);
    }
  }

  if (!this.preferences.currency) {
    try {
      const currency = await Currency.findOne({ code: 'USD' }).exec();
      this.preferences.currency = currency._id;
    } catch (err) {
      return next(error);
    }
  }

  if (!this.preferences.language) {
    try {
      const language = await Language.findOne({ code: 'EN' }).exec();
      this.preferences.language = language._id;
    } catch (err) {
      return next(error);
    }
  }

  next();
});

UserSchema.pre('findOneAndUpdate', async function (next) {
  const newPassword = this._update.$set.password;
  if (newPassword) {
    if (newPassword.length < 6) {
      return next({
        code: 403,
        message: `Password must be at least 6, got ${newPassword.length}`,
      });
    }

    const user = await this.model.findOne(this.getQuery());
    const isSamePass = await user.comparePassword(user.password, newPassword);

    if (isSamePass) {
      return next({
        code: 403,
        message: `You can't use same password as registred!`,
      });
    }
    this._update.$set.password = await hashPassword(newPassword);
  }
  next();
});

UserSchema.pre('save', async function (next) {
  if (!this.password || !this.isModified('password')) return next;

  try {
    this.password = await hashPassword(this.password);
    next();
  } catch (err) {
    Logger.error(`User could not be saved! ${err}`);
    return next(err);
  }
});

UserSchema.methods = {
  comparePassword: async function (userPassword, passwordEntered) {
    try {
      return await bcrypt.compare(passwordEntered, userPassword);
    } catch (error) {
      throw new Error(error);
    }
  },
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    delete object.password;
    return object;
  },
};

const User = mongoose.model('User', UserSchema);

export default User;
