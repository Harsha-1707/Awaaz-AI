const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const JWT_SECRET = process.env.JWT_SECRET || "awaaz_ai_super_secret_key_123";

// Login Route
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    // Check DB Connection
    if (mongoose.connection.readyState !== 1) {
      console.error("❌ Database not connected. State:", mongoose.connection.readyState);
      return res.status(500).json({ error: "Database connection is not established. Please ensure MongoDB is running." });
    }

    const user = await User.findOne({ username });
    if (!user) {
      console.log(`🔍 Login failed: User ${username} not found`);
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log(`🔍 Login failed: Incorrect password for ${username}`);
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        email: user.email
      }
    });
  } catch (error) {
    console.error("🔥 Critical Login Error:", error);
    res.status(500).json({ error: "Internal server error: " + error.message });
  }
});

module.exports = router;
