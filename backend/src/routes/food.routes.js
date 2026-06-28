// backend/src/routes/food.routes.js
const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
const { authenticate, isAdmin } = require('../middleware/auth');

// Get all food items
router.get('/', async (req, res) => {
  try {
    const items = await FoodItem.find({ isAvailable: true });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single food item
router.get('/:id', async (req, res) => {
  try {
    const item = await FoodItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create food item (Admin only)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;
    const foodItem = new FoodItem({
      name,
      description,
      price,
      category,
      imageUrl: imageUrl || 'https://via.placeholder.com/200'
    });
    await foodItem.save();
    res.status(201).json(foodItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update food item (Admin only)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const updates = req.body;
    const item = await FoodItem.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete food item (Admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const item = await FoodItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    res.json({ message: 'Food item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;