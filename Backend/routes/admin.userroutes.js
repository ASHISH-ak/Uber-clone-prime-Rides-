const express = require('express');
const router = express.Router();

const userModel = require("../db/models/user.model")      // adjust path if needed
const Captain = require('../db/models/captain.model'); // adjust path if needed
const Ride = require('../db/models/ride.model');       // adjust path if needed
const { getFareConfig, updateFareConfig } = require('../config/fareConfig');

router.get('/', async (req, res) => {
    try {
      const users = await userModel.find({});
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json({ message: 'Failed to fetch users', error: err.message });
    }
  });
  
  // DELETE a user by ID
  router.delete('/:id', async (req, res) => {
    try {
      const user = await userModel.findByIdAndDelete(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
  
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Failed to delete user', error: err.message });
    }
  });

  module.exports = router;
