import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const schemaOptions = {
  timestamps: false,
  autoIndex: true,
};

const LanguageSchema = new mongoose.Schema(
  {
    // ex: EN
    code: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    // ex: English
    name: {
      type: String,
      required: true,
    },
    flagURL: {
      type: String,
      trim: true,
      required: true,
    },
  },
  schemaOptions
);

LanguageSchema.plugin(mongoosePaginate);

LanguageSchema.path('code').validate(
  async (code) => !(await mongoose.models.Language.countDocuments({ code })),
  'This Language Already Exist!'
);

LanguageSchema.methods = {
  toJSON: function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  },
};

const Language = mongoose.model('Language', LanguageSchema);

export default Language;
