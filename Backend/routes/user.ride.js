// routes/user.rides.js
const express = require("express");
const router = express.Router();
const Ride = require("../db/models/ride.model");
const Captain = require("../db/models/captain.model");

router.get("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const rides = await Ride.find({ user: userId })
      .populate({
        path: "captain",
        select: "vehicle.vehicleType",
      })
      .sort({ createdAt: -1 }); // Latest first

    res.status(200).json({ rides });
  } catch (error) {
    console.error("Error fetching user rides:", error);
    res.status(500).json({ message: "Failed to fetch rides" });
  }
});


router.get('/earnings/:captainId', async (req, res) => {
  const { captainId } = req.params;

  try {
    const rides = await Ride.find({
      captain: captainId,
      status: 'completed'
    });

    const totalEarnings = rides.reduce((sum, ride) => sum + ride.fare, 0);
    res.status(200).json({ totalEarnings });
  } catch (error) {
    console.error('Error fetching earnings:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;
