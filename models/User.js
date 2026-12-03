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
  password: { type: String, required: function() {
      return !this.githubId }, minlength: 5 },
  githubId: { type: String, unique: true, sparse: true },
});

userSchema.pre('save', async function () {
  if (this.password && (this.isNew || this.isModified('password'))) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(this.password, saltRounds);
    this.password = hashedPassword;
  }
});

userSchema.methods.isCorrectPassword = async function (password) {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

const User = model('User', userSchema);

export default User;
