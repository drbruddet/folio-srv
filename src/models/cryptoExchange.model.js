import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import Exchange from './Exchange.model';

const schemaOptions = {
  timestamps: true,
  autoIndex: true,
};

const shortenFromStart = () => `${this.substr(0, 8)}...`;

export const CryptoExchangeJson = {
  name: {
    type: String,
    required: true,
    minLength: [2, 'Username must be at least 2, got {VALUE}'],
    maxLength: [32, 'Username must be at most 32, got {VALUE}'],
    trim: true,
    match: [/^[a-zA-Z0-9]+$/, 'is invalid'],
  },
  isExchange: {
    type: Boolean,
    required: [true, 'Account type must be set'],
  },
  exchange: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exchange',
    required: function () {
      return this.isExchange;
    },
  },
  publicKey: {
    type: String,
    trim: true,
    minLength: [2, 'Public Key must be at least 2, got {VALUE}'],
    required: function () {
      return this.isExchange;
    },
  },
  shortPublicKey: {
    type: String,
    required: function () {
      return this.isExchange;
    },
  },
  secretKey: {
    type: String,
    trim: true,
    minLength: [2, 'Secret Key must be at least 2, got {VALUE}'],
    required: function () {
      return this.isExchange;
    },
  },
  passphrase: {
    type: String,
    required: false,
  },
  isActive: {
    type: Boolean,
    required: true,
  },
};

const CryptoExchangeSchema = new mongoose.Schema(
  CryptoExchangeJson,
  schemaOptions
);

CryptoExchangeSchema.plugin(mongoosePaginate);

CryptoExchangeSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

CryptoExchangeSchema.pre('save', () => {
  this.shortPublicKey = isExchange ? this.publicKey.shortenFromStart() : '';
  next();
});

const CryptoExchange = mongoose.model('CryptoExchange', CryptoExchangeSchema);

export default CryptoExchange;
