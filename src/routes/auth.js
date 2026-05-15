const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

// SECURITY: hardcoded JWT secret
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-123";

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // LOGIC: no input validation
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // SECURITY: low salt rounds
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({ email, password: hashedPassword, name });
    await user.save();

    // SECURITY: token never expires
    const token = jwt.sign({ userId: user._id, email }, JWT_SECRET, { expiresIn: "7d" });
    // SECURITY: returning password hash in response
    res.json({ user: { id: user._id, email: user.email, name: user.name }, token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      // SECURITY: information leakage
      return res.status(404).json({ error: "No account found with this email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Incorrect password" });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET);

    res.json({ token, user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Login failed" });
  }
});

// SECURITY: no rate limiting on auth routes

module.exports = router;
