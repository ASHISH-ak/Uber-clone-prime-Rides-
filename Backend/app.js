const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv')
dotenv.config();
const connectToDb = require('./db/db');
const cors = require("cors");
const userroute = require('./routes/user.routes')
const captainRoute= require('./routes/captain.routes');
const mapRoutes = require("../Backend/routes/map.routes");
const rideRoutes = require("../Backend/routes/ride.routes");
const adminRoutes = require('../Backend/routes/admin.routes');
const adminUserRoutes = require("../Backend/routes/admin.userroutes");
const adminCaptainRoutes = require("../Backend/routes/admin.captain");
const userRide = require("../Backend/routes/user.ride");
const captainActivity = require("../Backend/routes/captain.activity");


connectToDb();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.get('/',(req,res)=>{
    res.send("hello world");
});


app.use('/user',userroute);
app.use('/captain',captainRoute);
app.use('/map', mapRoutes);
app.use('/ride',rideRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin', adminCaptainRoutes);
app.use("/rides",userRide);
app.use("/api",captainActivity);


module.exports=app;
