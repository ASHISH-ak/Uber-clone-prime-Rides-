const express = require("express");
const router = express.Router();

const userController = require("../controller/user.controller");
const authMiddleWare = require("../middleware/user.auth");
const authMiddleWare2 = require("../middleware/user.auth2");

router.post('/register',
    userController.registerUser 
);

router.post('/login',
    userController.login
);

router.get('/profile',authMiddleWare2.authUser,
    userController.profile
);

router.get('/logout', authMiddleWare.authUser,
     userController.logoutUser
);
module.exports=router;