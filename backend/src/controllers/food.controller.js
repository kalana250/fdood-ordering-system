// backend/src/controllers/food.controller.js
const FoodItem = require('../models/FoodItem');

// Get all food items
const getAllFoodItems = async (req, res) => {
  try {
    const items = await FoodItem.find({ isAvailable: true });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single food item
const getFoodItemById = async (req, res) => {
  try {
    const item = await FoodItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Create food item (Admin only)
const createFoodItem = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;
    const foodItem = new FoodItem({
      name,
      description,
      price,
      category,
      imageUrl
    });
    await foodItem.save();
    res.status(201).json(foodItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update food item (Admin only)
const updateFoodItem = async (req, res) => {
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
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete food item (Admin only)
const deleteFoodItem = async (req, res) => {
  try {
    const item = await FoodItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    res.json({ message: 'Food item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllFoodItems,
  getFoodItemById,
  createFoodItem,
  updateFoodItem,
  deleteFoodItem
};