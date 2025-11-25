const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const memoryStorage = require("../utils/memoryStorage");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "SECRET123";

const isDbConnected = () => mongoose.connection.readyState === 1;

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, error: "Missing fields" });
    }

    if (isDbConnected()) {
      const emailExists = await User.findOne({ email });
      if (emailExists) return res.status(409).json({ success: false, error: "Email already exists" });

      const usernameExists = await User.findOne({ username });
      if (usernameExists) return res.status(409).json({ success: false, error: "Username already taken" });

      const hashed = await bcrypt.hash(password, 10);

      const newUser = await User.create({ username, email, password: hashed });

      return res.status(201).json({
        success: true,
        user: { id: newUser._id, username: newUser.username, email: newUser.email }
      });
    } else {
      // in-memory fallback
      const emailExists = memoryStorage.users.find(u => u.email === email);
      if (emailExists) return res.status(409).json({ success: false, error: "Email already exists" });

      const usernameExists = memoryStorage.users.find(u => u.username === username);
      if (usernameExists) return res.status(409).json({ success: false, error: "Username already taken" });

      const hashed = await bcrypt.hash(password, 10);
      const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password: hashed,
        loopPoints: 0,
        plasticSaved: 0,
        co2Saved: 0,
        preferences: { notifications: true, theme: "light" }
      };

      memoryStorage.users.push(newUser);

      return res.status(201).json({
        success: true,
        user: { id: newUser.id, username: newUser.username, email: newUser.email }
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, error: "Missing fields" });

    if (isDbConnected()) {
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ success: false, error: "User not found" });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ success: false, error: "Incorrect password" });

      const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

      return res.json({
        success: true,
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          loopPoints: user.loopPoints ?? 0,
          plasticSaved: user.plasticSaved ?? 0,
          co2Saved: user.co2Saved ?? 0,
          preferences: user.preferences ?? {}
        }
      });
    } else {
      // in-memory login
      const user = memoryStorage.users.find(u => u.email === email);
      if (!user) return res.status(404).json({ success: false, error: "User not found" });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ success: false, error: "Incorrect password" });

      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });

      return res.json({
        success: true,
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          loopPoints: user.loopPoints || 0,
          plasticSaved: user.plasticSaved || 0,
          co2Saved: user.co2Saved || 0,
          preferences: user.preferences || {}
        }
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
