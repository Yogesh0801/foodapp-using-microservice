const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const router = express.Router();

// User Service
router.use(
    "/users",
    createProxyMiddleware({
        target: process.env.USER_SERVICE,
        changeOrigin: true,
        pathRewrite: {
            "^/api/users": "",
        },
    })
);

// Recipe Service
router.use(
    "/recipes",
    createProxyMiddleware({
        target: process.env.RECIPE_SERVICE,
        changeOrigin: true,
        pathRewrite: {
            "^/api/recipes": "",
        },
    })
);

// Order Service
router.use(
    "/orders",
    createProxyMiddleware({
        target: process.env.ORDER_SERVICE,
        changeOrigin: true,
        pathRewrite: {
            "^/api/orders": "",
        },
    })
);

module.exports = router;