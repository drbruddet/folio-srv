import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import { EXCHANGE_TYPE, CHAIN_TYPE } from '../config/constants';

const schemaOptions = {
  timestamps: true,
  autoIndex: true,
};

const ExchangeSchema = new mongoose.Schema(
  {
    coingecko_id: {
      type: String,
      required: [true, 'Coin gecko ID must be filled for application data!'],
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: false,
      trim: true,
    },
    logo: {
      type: String,
      required: false,
      trim: true,
    },
    year_established: {
      type: Number,
      required: false,
      trim: true,
    },
    country: {
      type: String,
      required: false,
      trim: true,
    },
    hexColor: {
      type: String,
      required: false,
      trim: true,
      minLength: 7,
      maxLength: 7,
    },
    isAvailable: {
      type: Boolean,
      required: [true, 'Exchange Availibility must be set'],
      default: false,
    },
    type: {
      type: String,
      enum: {
        values: EXCHANGE_TYPE,
        message: `Exchange Type is Required. Possible values are: ${EXCHANGE_TYPE}`,
      },
      required: true,
    },
    chainType: {
      type: String,
      enum: {
        values: CHAIN_TYPE,
        message: `Token Chain Type is Required when Type is "decentralized". Possible values are: ${CHAIN_TYPE}`,
      },
      required: (val) => val.type === 'decentrilized',
    },
  },
  schemaOptions
);

ExchangeSchema.plugin(mongoosePaginate);

ExchangeSchema.path('coingecko_id').validate(
  async (coingecko_id) =>
    !(await mongoose.models.Exchange.countDocuments({ coingecko_id })),
  'This Exchange Already Exist!'
);

ExchangeSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

ExchangeSchema.statics = {
  getExchangeTypes: () => EXCHANGE_TYPE,
  getChainTypes: () => CHAIN_TYPE,
};

const Exchange =
  mongoose.models.Exchange || mongoose.model('Exchange', ExchangeSchema);
export default Exchange;
