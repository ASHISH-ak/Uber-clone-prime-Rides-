const express = require("express");
const router = express.Router();
const Admin = require("../db/models/admin.model");

// Register
router.post("/register", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const existing = await Admin.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await Admin.hashPassword(password);

    const admin = new Admin({
      fullname,
      email,
      password: hashedPassword
    });

    await admin.save();

    const token = admin.generateAuthToken();
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = admin.generateAuthToken();
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
