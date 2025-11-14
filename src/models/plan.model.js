import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import Currency from './currency.model';

const schemaOptions = {
  timestamps: false,
};

const PlanSchema = new mongoose.Schema(
  {
    // FREE, PRO, PREMIUM
    code: {
      type: String,
      required: true,
      uppercase: true,
    },
    decription: {
      type: String,
      required: false,
    },
    terms: {
      nbCryptoAddress: {
        type: Number,
        default: 1,
      },
      nbCryptoExchange: {
        type: Number,
        default: 1,
      },
    },
    prices: {
      month: {
        type: Number,
        required: false,
        default: 0,
      },
      year: {
        type: Number,
        required: false,
        default: 0,
      },
      currency: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Currency',
        required: false,
      },
    },
    /*
    Payement with user Id array
    */
  },
  schemaOptions
);

PlanSchema.plugin(mongoosePaginate);

PlanSchema.path('code').validate(
  async (code) => !(await mongoose.models.Plan.countDocuments({ code })),
  'This Plan Already Exist!'
);

PlanSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

const Plan = mongoose.model('Plan', PlanSchema);

export default Plan;
