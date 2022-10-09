import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const schemaOptions = {
  timestamps: true,
  autoIndex: true,
};

export const ContractJson = {
  contract: {
    type: String,
    required: true,
    unique: true,
  },
  chain_coingecko_id: {
    type: String,
    required: true,
    lowercase: true,
  },
  decimals: {
    type: Number,
    required: false,
  },
  explorerUrl: {
    type: String,
    required: true,
  },
  isNft: {
    type: Boolean,
    required: false,
    default: false,
  },
  isScam: {
    type: Boolean,
    required: false,
    default: false,
  },
  isAvailable: {
    type: Boolean,
    required: false,
    default: true,
  },
};

export const CoinJson = {
  coingecko_id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  // Ticker of the coin ex: BTC
  symbol: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
  },
  // Name of the project ex: Bitcoin
  name: {
    type: String,
    required: true,
    trim: true,
  },
  meta: {
    // Link of the project website
    link: {
      type: String,
      required: false,
      trim: true,
    },
    image: {
      type: String,
      required: false,
      trim: true,
    },
    localization: [
      {
        language: {
          type: String,
          required: false,
          uppercase: true,
        },
        value: {
          type: String,
          required: false,
        },
        required: false,
      },
    ],
  },
  type: {
    // Should be [ "native", "stablecoins", "token", "usd stablecoin", "eur stablecoin"]
    category: {
      type: String,
      required: false,
      trim: true,
      lowercase: true,
    },
    isStableCoin: {
      type: Boolean,
      required: false,
      default: false,
    },
    isNativeCoin: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  explorerAccountUrl: {
    type: String,
    required: false,
  },
  isAvailable: {
    type: Boolean,
    required: false,
    default: true,
  },
  // Coin gecko is platforms: []
  contracts: [ContractJson],
};

const ContractSchema = new mongoose.Schema(ContractJson, schemaOptions);
const CoinSchema = new mongoose.Schema(CoinJson, schemaOptions);

CoinSchema.plugin(mongoosePaginate);

ContractSchema.methods = {
  toJSON: () => {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

CoinSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

CoinSchema.index({ coingecko_id: 1 });

CoinSchema.path('coingecko_id').validate(
  async (coingecko_id) =>
    !(await mongoose.models.Coin.countDocuments({ coingecko_id })),
  'This Coin Already Exist!'
);

const Coin = mongoose.model('Coin', CoinSchema);

export default Coin;
