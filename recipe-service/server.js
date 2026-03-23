const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/", require("./routes/recipeRoutes"));

const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
  console.log(`Recipe Service running on port ${PORT}`);
});