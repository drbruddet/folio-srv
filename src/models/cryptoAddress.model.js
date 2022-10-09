import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import { CHAIN_TYPE } from '../config/constants';

const shortenMiddle = () =>
  `${this.substr(0, 4)}...${this.substr(this.length - 4, this.length)}`;

const schemaOptions = {
  timestamps: true,
  autoIndex: true,
};

export const CryptoAddressJson = {
  name: {
    type: String,
    required: true,
    minLength: [2, 'Username must be at least 2, got {VALUE}'],
    maxLength: [32, 'Username must be at most 32, got {VALUE}'],
    trim: true,
    match: [/^[a-zA-Z0-9]+$/, 'is invalid'],
  },
  isAddress: {
    type: Boolean,
    required: [true, 'Account type must be set'],
  },
  address: {
    type: String,
    required: function () {
      return this.isAddress;
    },
  },
  shortAddress: {
    type: String,
    required: function () {
      return this.isAddress;
    },
  },
  prefixChain: {
    type: String,
    enum: { values: CHAIN_TYPE, message: '{VALUE} is not supported' },
    uppercase: true,
    required: function () {
      return this.isAddress;
    },
  },
  isActive: {
    type: Boolean,
    required: true,
  },
};

const CryptoAddressSchema = new mongoose.Schema(
  CryptoAddressSchema,
  schemaOptions
);

CryptoAddressSchema.plugin(mongoosePaginate);

CryptoAddressSchema.statics = {
  getChainTypes: () => CHAIN_TYPE,
};

CryptoAddressSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

CryptoAddressSchema.pre('save', () => {
  this.shortAddress = isAddress ? this.address.shortenMiddle() : '';
  next();
});

const cryptoAddress = mongoose.model('CryptoAddress', CryptoAddressSchema);

export default cryptoAddress;
