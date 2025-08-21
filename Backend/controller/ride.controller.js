const rideService = require("../services/ride.service");
const mapService = require("../services/maps.services");
const {sendMessageToSocketId} = require("../socket");
const rideModel = require("../db/models/ride.model");


module.exports.createRide = async (req, res) => {
   

    const { userId, pickup, destination, vehicleType } = req.body;

    try {
        const ride = await rideService.createRide({ user: req.user._id, pickup, destination, vehicleType });
         res.status(201).json(ride);

         const pickUpCoordinates = await mapService.getAddressCoordinates(pickup);
         console.log(pickUpCoordinates);

         const captainsInRaius = await mapService.getCaptainsInTheRadius(pickUpCoordinates.ltd,pickUpCoordinates.lng,2);
         ride.otp="";
         const rideWithUser = await rideModel.findOne({ _id: ride._id }).populate('user');

         captainsInRaius.map(captain => {

            sendMessageToSocketId(captain.socketId, {
                event: 'new-ride',
                data: rideWithUser
            })

        })


    } catch (err) {

        console.log(err);
        return res.status(500).json({ message: err.message });
    }

};

module.exports.getFare = async (req,res)=>{
    const {pickup,destination} = req.query;
    try{
        const fare = await rideService.getFare(pickup,destination);
        return res.status(200).json(fare);
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }
}

module.exports.confirmRide = async (req,res)=>{
    const {rideId} = req.body;

    console.log("this is ride id");
    console.log(rideId);

    try{
        const ride = await rideService.confirmRide({ rideId, captain: req.captain });
        sendMessageToSocketId(ride.user.socketId,{
            event:'ride-confirmed',
            data:ride
        })
        
        return res.status(200).json(ride);
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

module.exports.startRide = async (req, res) => {
    

    const { rideId, otp } = req.query;

    try {
        const ride = await rideService.startRide({ rideId, otp, captain: req.captain });

        console.log(ride);

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-started',
            data: ride
        })

        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.endRide = async (req, res) => {

    const { rideId } = req.body;

    try {
        const ride = await rideService.endRide({ rideId, captain: req.captain });

        sendMessageToSocketId(ride.user.socketId, {
            event: 'ride-ended',
            data: ride
        })

        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    } 
}