const usermodel = require('../db/models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const captainModel = require("../db/models/captain.model");


module.exports.authUser = async (req,res,next)=>{

    const token = req.cookies.token || req.headers.authorization.split('')[1];
    // const token = localStorage.getItem('token');
    // console.log(token);

    // const token = req.cookies?.token || 
    // (req.headers.authorization?.startsWith('Bearer ') 
    //   ? req.headers.authorization.split(' ')[1] 
    //   : null);

    if(!token){
        res.status(404).json({message:"Unauthorize"});
    }
try {
    const decoded = jwt.verify(token,'shhhhh');

    const user = await usermodel.findById(decoded._id);
    req.user = user;
    return next();
} catch (error) {
    res.status(404).json({message:"Unauthorize"});
}
    
}

module.exports.authCaptain = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];


    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }


    try {
        const decoded = jwt.verify(token,'shhhhh');
        const captain = await captainModel.findById(decoded._id)
        req.captain = captain;

        return next()
    } catch (err) {
        console.log(err);

        res.status(401).json({ message: 'Unauthorized' });
    }
}