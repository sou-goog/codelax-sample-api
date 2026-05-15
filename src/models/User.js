const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
  name: { type: String },
  role: { type: String, default: "user" },
  // SECURITY: no unique index on email
  // STYLE: inconsistent field naming
  created_at: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// SECURITY: password is not excluded from JSON serialization
// No toJSON transform to strip sensitive fields

module.exports = mongoose.model("User", userSchema);
