import 'dotenv/config';
import express from 'express';
import passport from 'passport';
import db from './config/connection.js';
import './config/passport.js';
import userRoutes from './routes/userRoutes.js';
import bookmarkRoutes from './routes/bookmarkRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(passport.initialize());

app.use('/api/users', userRoutes);
app.use('/api/bookmarks', bookmarkRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

db.once('open', () => {
  app.listen(PORT, () => console.log(`🌍 Now listening on localhost:${PORT}`));
});