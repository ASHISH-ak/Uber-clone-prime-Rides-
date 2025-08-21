const usermodel = require('../db/models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


module.exports.authUser = async (req,res,next)=>{

    // const token = req.cookies.token || req.headers.authorization.split('')[1];

  
    // console.log(req);
    // console.log(req.headers); 
    const authHeader = req.headers.authorization;
    console.log(authHeader);
    const token = authHeader.split(" ")[1];
    console.log(token);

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
    console.log(user);
    req.user = user;
    return next();
} catch (error) {
    res.status(404).json({message:"Unauthorize"});
}
    
}