const express = require("express");
const Product = require("../models/Product");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    // PERFORMANCE: no pagination, no field selection, populating everything
    const products = await Product.find({}).populate("createdBy");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create product
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    // LOGIC: price can be negative
    // LOGIC: no validation on required fields
    const product = new Product({
      name,
      price,
      description,
      category,
      createdBy: req.user.userId,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.log("Error creating product:", err);
    res.status(500).json({ error: "Failed to create product" });
  }
});

// Update product - LOGIC: no ownership check
router.put("/:id", authenticate, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!product) return res.status(404).json({ error: "Not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product
router.delete("/:id", authenticate, async (req, res) => {
  try {
    // PERFORMANCE: not checking if product exists before delete
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PERFORMANCE: N+1 query — fetching reviews one by one
router.get("/:id/reviews", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Not found" });

    const reviews = [];
    for (const reviewId of product.reviewIds || []) {
      const review = await Product.findById(reviewId);
      reviews.push(review);
    }

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
