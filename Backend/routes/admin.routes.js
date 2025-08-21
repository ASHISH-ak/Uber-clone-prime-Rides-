const express = require('express');
const router = express.Router();

const User = require("../db/models/user.model")      // adjust path if needed
const Captain = require('../db/models/captain.model'); // adjust path if needed
const Ride = require('../db/models/ride.model');       // adjust path if needed
const { getFareConfig, updateFareConfig } = require('../config/fareConfig');

router.get('/stats', async (req, res) => {
    try {
        const usersCount = await User.countDocuments();
        const captainsCount = await Captain.countDocuments();
        const ridesCount = await Ride.countDocuments();

        res.status(200).json({
            users: usersCount,
            captains: captainsCount,
            rides: ridesCount
        });
    } catch (err) {
        console.error('Error getting stats:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/captains-by-vehicle', async (req, res) => {
    try {
        const carCount = await Captain.countDocuments({ 'vehicle.vehicleType': 'car' });
        const autoCount = await Captain.countDocuments({ 'vehicle.vehicleType': 'auto' });
        const motoCount = await Captain.countDocuments({ 'vehicle.vehicleType': 'motorcycle' });

        res.status(200).json({
            car: carCount,
            auto: autoCount,
            motorcycle: motoCount
        });
    } catch (err) {
        console.error('Error getting captain vehicle stats:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/fare-config', (req, res) => {
    res.json(getFareConfig());
  });
  
  router.put('/fare-config/:type', (req, res) => {
    const { type } = req.params;
    const { baseFare, perKmRate, perMinuteRate } = req.body;
  
    updateFareConfig(type, { baseFare, perKmRate, perMinuteRate });
    res.json({ message: 'Fare updated successfully', updated: getFareConfig()[type] });
  });

 


module.exports = router;
