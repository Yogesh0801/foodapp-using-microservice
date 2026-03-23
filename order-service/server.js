const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 4003;

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});