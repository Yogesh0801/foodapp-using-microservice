const Order = require("../models/orderModel");

// Create Order
const createOrder = async (req, res) => {
  try {
    const { userId, recipeId, quantity, totalPrice } = req.body;

    const order = await Order.create({
      userId,
      recipeId,
      quantity,
      totalPrice,
    });

    res.json(order);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Get All Orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Update Status
const updateOrder = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.json({ message: error.message });
  }
};

// Delete Order
const deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
};