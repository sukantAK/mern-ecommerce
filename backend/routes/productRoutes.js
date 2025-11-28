const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/authMiddleware");

// GET /api/products - list all
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error("Error getting products:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/products - create (admin only)
router.post("/", protect, admin, async (req, res) => {
  try {
    const { name, description, price, image } = req.body;

    if (!name || !price) {
      return res
        .status(400)
        .json({ message: "Name and price are required" });
    }

    const product = new Product({
      name,
      description,
      price,
      image
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).json({ message: "Error creating product" });
  }
});

module.exports = router;
