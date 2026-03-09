

// REGISTER
const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

/*
====================================
REGISTER ROUTE
====================================
*/
router.post("/register", async (req, res) => {
  try {
    console.log("Register API Hit ✅");

    const { username, email, password, displayName } = req.body;

    const existingUser = await User.findOne({ username });
    const user = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      displayName
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    console.log("REGISTER ERROR 👉", error);
    res.status(500).json({ message: "Signup failed" });
  }
});

//login route
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    const user = await User.findOne({
      $or: [
        { username: trimmedUsername },
        { email: trimmedUsername }
      ]
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(trimmedPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
    );

    res.json({
      token,
      _id: user._id,
      username: user.username,
      email: user.email,
      displayName: user.displayName
    });

  } catch (error) {
    console.log("LOGIN ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
});

/*
====================================
GET USER
====================================
*/
router.get("/:id", async (req, res) => {
  try {
    console.log("GET USER ROUTE HIT");

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;