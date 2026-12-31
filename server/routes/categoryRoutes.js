import { Router } from 'express';
import Category from '../models/Category.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, async (req, res) => {
  const cats = await Category.find().sort({ name: 1 });
  res.json(cats);
});

router.post('/', protect, authorize('Admin'), async (req, res) => {
  try {
    const cat = await Category.create({ name: req.body.name });
    res.status(201).json(cat);
  } catch {
    res.status(400).json({ message: 'Category already exists' });
  }
});

router.delete('/:id', protect, authorize('Admin'), async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;