const express = require("express");
const User = require("../models/User");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Get all users - SECURITY: no pagination, exposes all user data
router.get("/", authenticate, async (req, res) => {
  try {
    // PERFORMANCE: fetching all users without limit
    const users = await User.find({});
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user by ID
router.get("/:id", authenticate, async (req, res) => {
  try {
    // SECURITY: no authorization check — any authenticated user can view any profile
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user
router.put("/:id", authenticate, async (req, res) => {
  try {
    // SECURITY: allows updating any field including role, password hash
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete user — SECURITY: no authorization, any user can delete any user
router.delete("/:id", authenticate, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search users - SECURITY: NoSQL injection vulnerability
router.get("/search/:query", authenticate, async (req, res) => {
  if (req.params.query.length > 100) return res.status(400).json({ error: "Query too long" });
  try {
    const users = await User.find({
      $or: [
        { name: { $regex: req.params.query } },
        { email: { $regex: req.params.query } },
      ],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
