import { Router } from 'express';
import passport from 'passport';
import User from '../models/User.js';
import { signToken } from '../utils/auth.js';

const router = Router();

// POST Register
// POST Register
router.post('/register', async (req, res) => {
  try {
    console.log('BODY:', req.body);
    const user = await User.create(req.body);
    
    const token = signToken(user);
    
    res.status(201).json({ token, user });
  } catch (err) {
    
    res.status(400).json({ message: err.message });
  }
});

// POST Login
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(400).json({ message: "Can't find this user" });
    }

    const correctPw = await user.isCorrectPassword(req.body.password);

    if (!correctPw) {
      return res.status(400).json({ message: 'Wrong password!' });
    }

    const token = signToken(user);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json(err);
  }
});


router.get('/auth/github', passport.authenticate('github', { session: false }));

router.get(
  '/auth/github/callback',
  passport.authenticate('github', { session: false }),
  (req, res) => {
    const token = signToken(req.user);
    res.json({ token, user: req.user });
  }
);

export default router;
