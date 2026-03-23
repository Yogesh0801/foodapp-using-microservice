const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");



const { registerUser, loginUser } = require("../controller/userController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/protected-route", protect, (req, res) => {
  res.json({ message: "Protected route accessed" });
});

module.exports = router;