const express = require("express");
const router = express.Router();
const authMiddleWare = require("../middleware/user.auth");
const mapController = require("../controller/map.controller");


router.get('/get-coordinates',authMiddleWare.authUser,
    mapController.getCoordinates
)

router.get('/get-distance-time',authMiddleWare.authUser,
    mapController.getDistance
)

router.get('/get-suggestion',
    mapController.getSuggestion
)


module.exports = router;