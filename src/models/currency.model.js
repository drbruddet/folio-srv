import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const schemaOptions = {
  timestamps: false,
  autoIndex: true,
};

const CurrencySchema = new mongoose.Schema(
  {
    // ex: USD
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    // ex: $
    symbol: {
      type: String,
      required: true,
    },
    // ex: United States
    country: {
      type: String,
      required: true,
    },
    // ex: US Dollar
    description: {
      type: String,
      required: true,
      trim: true,
    },
    // icon collection from reactIcon: import .. from 'react-icons/fa';
    iconCollection: {
      type: String,
      required: false,
    },
    // icon name from reactIcon import { FaBeer } from ...
    iconName: {
      type: String,
      required: false,
    },
  },
  schemaOptions
);

CurrencySchema.plugin(mongoosePaginate);

CurrencySchema.path('code').validate(
  async (code) => !(await mongoose.models.Currency.countDocuments({ code })),
  'This Currency Already Exist!'
);

CurrencySchema.virtual('name').get(
  () => this.code[0] + this.code.substring(1).toLowerCase()
);

CurrencySchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

const Currency = mongoose.model('Currency', CurrencySchema);

export default Currency;
