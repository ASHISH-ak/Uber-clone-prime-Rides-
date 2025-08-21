const captainModel = require('../db/models/captain.model');

module.exports.register = async (req,res,next)=>{


    const {fullname,email,password,vehicle} = req.body
    const isCaptainExist = await captainModel.findOne({email});
    if(isCaptainExist){
        return res.status(400).json({ message:"Captain Already Exists" });
    }

    const hashPassword = await captainModel.hashPassword(password);

    try {
        const captain = await captainModel.create({
            fullname:{
                firstname:fullname.firstname,
                lastname:fullname.lastname
            },
            email:email,
            password:hashPassword,
            vehicle:{
                color:vehicle.color,
                plate:vehicle.plate,
                capacity:vehicle.capacity,
                vehicleType:vehicle.vehicleType
            }
        });

        res.status(201).json({ message: "Captain registered successfully", captain });
    } catch (error) {
         res.status(500).json({ message: "Error registering captain", error: error.message });
    }



}

module.exports.loginCaptain = async (req, res, next) => {
   

    const { email, password } = req.body;

    const captain = await captainModel.findOne({ email }).select('+password');

    if (!captain) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await captain.comparePassword(password);

    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = captain.generateAuthToken();

    res.cookie('token', token);

    res.status(200).json({ token, captain });
}