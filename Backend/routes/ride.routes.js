const express = require('express');
const router = express.Router();
const authMiddleWare = require("../middleware/user.auth");
const authMiddleWare2 = require("../middleware/user.auth2");
const rideController = require("../controller/ride.controller");
const authMiddleWare3 = require("../middleware/captain.auth2");

router.post('/create',
        authMiddleWare2.authUser,
        rideController.createRide
)

router.get('/get-fare',
        rideController.getFare
)
router.post('/confirm',
        authMiddleWare.authCaptain,
        rideController.confirmRide
)
router.get('/start-ride',
        authMiddleWare.authCaptain,
        rideController.startRide
    )
router.post('/end-ride',
        authMiddleWare.authCaptain,
        rideController.endRide
    )

module.exports = router;

