const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    title: { type: String, required: true },
    ingredients: { type: String, required: true },
    instructions: { type: String, required: true },
    time: { type: Number, required: true },
    coverImage: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);