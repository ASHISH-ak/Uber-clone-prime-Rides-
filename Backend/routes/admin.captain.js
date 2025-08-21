const express = require('express');
const router = express.Router();
const Captain = require("../db/models/captain.model");
const Ride = require("../db/models/ride.model");
const Admin = require("../db/models/admin.model");

// adjust the path to your actual model

// @route   GET /api/admin/captains
// @desc    Get all captains
// @access  Admin
router.get('/captains', async (req, res) => {
  try {
    const captains = await Captain.find();
    res.json(captains);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/admin/captains/:id
// @desc    Delete a captain by ID
// @access  Admin
router.delete('/captains/:id', async (req, res) => {
  try {
    const captain = await Captain.findById(req.params.id);

    if (!captain) {
      return res.status(404).json({ msg: 'Captain not found' });
    }

    await Captain.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Captain deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get("/rides", async (req, res) => {
    try {
      const rides = await Ride.find()
        .populate({ path: "user", select: "fullname email", strictPopulate: false })
        .populate({ path: "captain", select: "fullname email", strictPopulate: false });
  
      res.status(200).json(rides);
    } catch (err) {
      console.error("Error fetching rides:", err);
      res.status(500).json({ error: "Failed to fetch rides" });
    }
  });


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
