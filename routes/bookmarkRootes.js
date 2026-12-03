import { Router } from 'express';
import Bookmark from '../models/Bookmark.js';
import { authMiddleware } from '../utils/auth.js';

const router = Router();

router.use(authMiddleware);

// GET all MY bookmarks
router.get('/', async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET one bookmark (only if it's mine)
router.get('/:id', async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ message: 'No bookmark found with this id!' });
    }
    if (bookmark.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to view this bookmark.' });
    }
    res.json(bookmark);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST create a bookmark with my id on it
router.post('/', async (req, res) => {
  try {
    const bookmark = await Bookmark.create({ ...req.body, user: req.user._id });
    res.status(201).json(bookmark);
  } catch (err) {
    res.status(400).json(err);
  }
});

// PUT update (owner only)
router.put('/:id', async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ message: 'No bookmark found with this id!' });
    }
    if (bookmark.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to update this bookmark.' });
    }

    const { user, ...updates } = req.body;
    const updated = await Bookmark.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE (owner only)
router.delete('/:id', async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ message: 'No bookmark found with this id!' });
    }
    if (bookmark.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to delete this bookmark.' });
    }

    await bookmark.deleteOne();
    res.json({ message: 'Bookmark deleted!' });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;