import { Schema, model } from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new Schema({
  username: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, 'Must use a valid email address'],
  },
  password: { type: String, minlength: 5 },
  githubId: { type: String, unique: true, sparse: true },
});

userSchema.pre('save', async function (next) {
  if (this.password && (this.isNew || this.isModified('password'))) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

userSchema.methods.isCorrectPassword = async function (password) {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

const User = model('User', userSchema);

export default User;
