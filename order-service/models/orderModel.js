const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
  {
    userId: String,
    recipeId: String,
    quantity: Number,
    totalPrice: Number,
    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);