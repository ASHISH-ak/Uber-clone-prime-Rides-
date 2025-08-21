const express = require("express");
const router = express.Router();

const captainController = require("../controller/captain.controller");

router.post("/register",
    captainController.register
);

router.post('/login',
    captainController.loginCaptain
);

module.exports = router;