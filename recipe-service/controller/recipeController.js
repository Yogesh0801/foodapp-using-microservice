const Recipe = require("../models/recipeModel");

// Get all
const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Get by ID
const getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.json({ message: "Not found" });
    res.json(recipe);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Add
const addRecipe = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { title, ingredients, instructions, time } = req.body;

    if (!title || !ingredients || !instructions || !time) {
      return res.status(400).json({ message: "Fields required" });
    }

    const newRecipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      time,
      userId: req.user?.id, // from token
    });

    res.json(newRecipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update
const editRecipe = async (req, res) => {
  try {
    const updated = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Delete
const deleteRecipe = async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.json({ message: error.message });
  }
};

module.exports = {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
};