import mongoose from 'mongoose';

const schemaOptions = {
  timestamps: false,
};

const RoleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      uppercase: true,
    },
  },
  schemaOptions
);

RoleSchema.path('name').validate(
  async (name) => !(await mongoose.models.Role.countDocuments({ name })),
  'This Role Already Exist!'
);

const Role = mongoose.model('Role', RoleSchema);

export default Role;
