const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(cors());

// USER SERVICE
app.use(
  "/api/users",
  createProxyMiddleware({
    target: process.env.USER_SERVICE,
    changeOrigin: true,
  })
);

// RECIPE SERVICE
app.use(
  "/api/recipes",
  createProxyMiddleware({
    target: process.env.RECIPE_SERVICE,
    changeOrigin: true,
  })
);

// ORDER SERVICE
app.use(
  "/api/orders",
  createProxyMiddleware({
    target: process.env.ORDER_SERVICE,
    changeOrigin: true,
  })
);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});