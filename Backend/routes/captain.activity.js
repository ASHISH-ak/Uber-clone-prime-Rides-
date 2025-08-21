// routes/captain.js
const express = require('express');
const router = express.Router();
const Ride = require('../db/models/ride.model');

// Get all rides for a specific captain
router.get('/captain-rides/:id', async (req, res) => {
    try {
        const rides = await Ride.find({ captain: req.params.id })
            .populate('user', 'fullname')
            .populate('captain', 'fullname vehicle');
        res.status(200).json(rides);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch rides' });
    }
});

module.exports = router;
