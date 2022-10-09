import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

import { CHAIN_TYPE } from '../config/constants';

const schemaOptions = {
  timestamps: false,
};

export const IbcProviderJson = {
  baseUrl: {
    type: String,
    required: false,
  },
  chainPath: {
    type: String,
    required: false,
  },
  isAvailable: {
    type: Boolean,
    required: true,
  },
  // NPM: chain-registry
  chainRegistryNPMModuleId: {
    type: String,
    required: false,
  },
};

export const ChainJson = {
  coingecko_id: {
    type: String,
    required: false,
    required: true,
    lowercase: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  shortname: {
    type: String,
    required: false,
    default: '',
    trim: true,
  },
  isAvailable: {
    type: Boolean,
    required: true,
  },
  colors: {
    color: {
      type: String,
      required: false,
    },
    hexColor: {
      type: String,
      required: false,
    },
    bgGradient: {
      type: String,
      required: false,
    },
  },
  explorer: {
    baseUrl: {
      type: String,
      required: false,
    },
    accountPath: {
      type: String,
      required: false,
    },
    contractPath: {
      type: String,
      required: false,
    },
  },
  type: {
    type: String,
    enum: {
      values: CHAIN_TYPE,
      message: `Chain type is not recognized. Possible values are: ${CHAIN_TYPE}`,
    },
    required: false,
  },
  _ibc_meta: {
    startAddr: {
      type: String,
      trim: true,
      required: function () {
        return type === 'IBC';
      },
    },
    providers: [IbcProviderJson],
  },
};

const IbcProviderSchema = new mongoose.Schema(IbcProviderJson);
const ChainSchema = new mongoose.Schema(ChainJson, schemaOptions);

ChainSchema.plugin(mongoosePaginate);

IbcProviderSchema.methods = {
  toJSON: () => {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

ChainSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

ChainSchema.path('coingecko_id').validate(
  async (coingecko_id) =>
    !(await mongoose.models.Chain.countDocuments({ coingecko_id })),
  'This Chain Already Exist!'
);

const Chain = mongoose.model('Chain', ChainSchema);

export default Chain;
