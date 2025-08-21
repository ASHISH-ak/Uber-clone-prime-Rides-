const mapService = require("../services/maps.services");


module.exports.getCoordinates = async (req, res, next) => {
    const {address} = req.body;


    try{
        const coordinates = await mapService.getAddressCoordinates(address);
        res.status(200).json(coordinates);
    }
    catch(error){
        res.status(404).json({message:'Coordinates not found'});
    }
};


module.exports.getDistance = async (req, res, next) => {
    const {origin,destination} = req.query;


    try{
        const distanceTime = await mapService.getDistanceTime(origin,destination);
        res.status(200).json(distanceTime);
    }
    catch(error){
        res.status(404).json({message:'distance not found'});
    }
};


module.exports.getSuggestion = async (req, res, next) => {
    const {input} = req.query;


    try{
        const suggestion = await mapService.getSuggestion(input);
        res.status(200).json(suggestion);
    }
    catch(err){
        console.error(err);
        res.status(404).json({message:'suggestion not found'});
    }
};
