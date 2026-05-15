const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  category: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  reviewIds: [{ type: mongoose.Schema.Types.ObjectId }],
  createdAt: { type: Date, default: Date.now },
});

// LOGIC: no validation — price could be negative, name could be empty
// PERFORMANCE: no indexes on commonly queried fields like category

module.exports = mongoose.model("Product", productSchema);
