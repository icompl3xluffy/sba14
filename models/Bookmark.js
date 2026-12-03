import { Schema, model } from 'mongoose';

const bookmarkSchema = new Schema({
  title: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

const Bookmark = model('Bookmark', bookmarkSchema);

export default Bookmark;