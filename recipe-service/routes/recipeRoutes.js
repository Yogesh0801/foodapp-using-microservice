const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
} = require("../controller/recipeController");

router.get("/", getRecipes);
router.get("/:id", getRecipe);
router.post("/", protect, addRecipe);
router.put("/:id", protect, editRecipe);
router.delete("/:id", protect, deleteRecipe);

module.exports = router;