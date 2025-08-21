import { useState,useRef,useEffect } from "react";
import { useContext } from "react";
import React from "react";
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import LocationSearchPannel from "../components/LocationSearchPannel";
import 'remixicon/fonts/remixicon.css'
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import { NavLink, useLocation } from 'react-router-dom';
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
import axios from "axios";
import { SocketContext } from "../context/SocketContext";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../components/LiveTracking";


const Home = ()=> {

    const location = useLocation();
    const [pickup,setPickup] = useState('');
    const [destination,setDestination] = useState('');
    const [openPanel,setOpenPanel] = useState(false);
    const panelRef = useRef(null);
    const [vehiclePanle,setVehiclePanel] = useState(false);
    const vehiclePanelRef = useRef(null);
    const [confirmRidePanel,setConfirmRidePanel] = useState(false);
    const confirmRidePanelRef = useRef(null);
    const [ pickupSuggestions, setPickupSuggestions ] = useState([])
    const [ destinationSuggestions, setDestinationSuggestions ] = useState([])
    const [ activeField, setActiveField ] = useState(null)

    const [vehicleFound,setVehicleFound] = useState(false);
    const vehicleFoundRef = useRef(null);

    const [fare,setFare] = useState({});
     const [ride,setRide] = useState(null);

    const [ vehicleType, setVehicleType ] = useState(null);
    const [waitingForDriver,setWaitingForDriver] = useState(false);
    const waitingForDriverRef = useRef(null);

    const navigate = useNavigate();
    const {socket} = useContext(SocketContext);
 

    const user = JSON.parse(localStorage.getItem("user"));
    console.log(user._id);
 
    useEffect(()=>{
        socket.emit("join",{userType:"user",userId:user._id});
    },)

    socket.on('ride-confirmed',ride=>{
        setVehicleFound(false)
        setWaitingForDriver(true)
        setRide(ride)
    })

    socket.on('ride-started',ride=>{
        setWaitingForDriver(false);
        console.log(ride);
        navigate('/riding', { state: { ride } })
    })

    const handlePickupChange = async (e) => {
        setPickup(e.target.value)
        try {
            const response = await axios.get(`http://localhost:5000/map/get-suggestion`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }

            })
            setPickupSuggestions(response.data)
        } catch {
            // handle error
        }
    }

    const handleDestinationChange = async (e) => {
        setDestination(e.target.value)
        try {
            const response = await axios.get(`http://localhost:5000/map/get-suggestion`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            setDestinationSuggestions(response.data)
        } catch {
            // handle error
        }
    }


const submitHandler = ()=>{
    e.preventDefault()
}
useGSAP(
    () => {
      if (openPanel) {
        gsap.to(panelRef.current, { height: "70%" });
      } else {
        gsap.to(panelRef.current, { height: "0%" });
      }
    },
    [openPanel] // Add this dependency array
  );

useGSAP(function(){
    if(vehiclePanle){
        gsap.to(vehiclePanelRef.current,{
            transform:'translateY(0)'
        })
    }else{
        gsap.to(vehiclePanelRef.current,{
            transform:'translateY(100%)'
        })
    }
},[vehiclePanle])

useGSAP(function(){
    if(confirmRidePanel){
        gsap.to(confirmRidePanelRef.current,{
            transform:'translateY(0)'
        })
    }else{
        gsap.to(confirmRidePanelRef.current,{
            transform:'translateY(100%)'
        })
    }
},[confirmRidePanel])


useGSAP(function(){
    if(vehicleFound){
        gsap.to(vehicleFoundRef.current,{
            transform:'translateY(0)'
        })
    }else{
        gsap.to(vehicleFoundRef.current,{
            transform:'translateY(100%)'
        })
    }
},[vehicleFound])

useGSAP(function () {
    if (waitingForDriver) {
        gsap.to(waitingForDriverRef.current, {
            transform: 'translateY(0)'
        })
    } else {
        gsap.to(waitingForDriverRef.current, {
            transform: 'translateY(100%)'
        })
    }
}, [ waitingForDriver ])

async function findTrip (){
    setOpenPanel(false);
    setVehiclePanel(true);

    const response = await axios.get(`http://localhost:5000/ride/get-fare`, {
        params: { pickup, destination },
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    })

    setFare(response.data);
}

async function createRide() {
    console.log("this is from createRide FUnctions");
    const response = await axios.post(`http://localhost:5000/ride/create`, {
        pickup,
        destination,
        vehicleType
    }, {
        headers: {
            authorization: `Bearer ${localStorage.getItem('token')}`
        }
    })


}

    return ( 
        <div className="h-screen relative overflow-hidden">
            
            <div className="h-screen w-screen" onClick={()=>{
                setVehiclePanel(false);
            }}>
                {/* for the temp use */}
               <LiveTracking/>
            </div>
            <div className=" flex flex-col justify-end absolute h-screen top-0 w-full ">
                <div className="h-[40%] p-5 bg-white overflow-y-auto">
                <h4 className="text-3xl font-semibold">Find a Trip</h4>
                <form onSubmit={(e)=>{
                    submitHandler(e)
                }}>
                    <input
                            onClick={() => {
                                setOpenPanel(true)
                                setActiveField('pickup')
                            }}
                            value={pickup}
                            onChange={handlePickupChange}
                            className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full'
                            type="text"
                            placeholder='Add a pick-up location'
                        />
                        <input
                            onClick={() => {
                                setOpenPanel(true)
                                setActiveField('destination')
                            }}
                            value={destination}
                            onChange={handleDestinationChange}
                            className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full  mt-3'
                            type="text"
                            placeholder='Enter your destination' />
                </form>
                <button
                 onClick={findTrip}
                        className='bg-black text-white px-4 py-2 rounded-lg mt-3 w-full '>
                        Find Trip
                    </button>
                </div>
                <div className=" bg-white h-0 p-5" ref={panelRef}>
                    <LocationSearchPannel 
                    suggestions={activeField === 'pickup' ? pickupSuggestions : destinationSuggestions}
                     setOpenPanel={setOpenPanel}
                     setVehiclePanel={setVehiclePanel}
                    setPickup={setPickup}
                    setDestination={setDestination}
                    activeField={activeField}
                    />
                </div>
            </div>

            <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
    <div className="flex justify-around items-center py-3">
        {/* Home Button */}
        <NavLink 
            to="/" 
            className={({ isActive }) => 
                `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
            }
            end
        >
            <i className="ri-home-fill text-2xl"></i>
            <span className="text-xs mt-1">Home</span>
        </NavLink>

        {/* Book Button */}
        <NavLink 
            to="/book" 
            className={({ isActive }) => 
                `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
            }
        >
            <i className="ri-book-line text-2xl"></i>
            <span className="text-xs mt-1">Book</span>
        </NavLink>

        {/* Activity Button */}
        <NavLink 
            to="/activity" 
            className={({ isActive }) => 
                `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
            }
        >
            <i className="ri-notification-line text-2xl"></i>
            <span className="text-xs mt-1">Activity</span>
        </NavLink>

        {/* Profile Button */}
        <NavLink 
            to="/profile" 
            className={({ isActive }) => 
                `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
            }
        >
            <i className="ri-user-line text-2xl"></i>
            <span className="text-xs mt-1">Profile</span>
        </NavLink>
    </div>
</div>

            <div ref={vehiclePanelRef} className="fixed w-full z-[80] bg-white translate-y-full bottom-0 p-3">
                <VehiclePanel 
                setVehicleType={setVehicleType}
                fare={fare} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel}/>
            </div>

            <div ref={confirmRidePanelRef} className="fixed w-full z-[70] bg-white translate-y-full bottom-0 p-3">
                <ConfirmRide
                pickup={pickup}
                destination={destination}
                fare={fare}
                vehicleType={vehicleType}
                 createRide={createRide}
                setVehicleFound={setVehicleFound} setConfirmRidePanel={setConfirmRidePanel}/>
            </div>

            <div ref={vehicleFoundRef}
            className="fixed w-full z-[60] bg-white translate-y-full  bottom-0 p-3">
                <LookingForDriver
                 pickup={pickup}
                 destination={destination}
                 fare={fare}
                 vehicleType={vehicleType}
                />
            </div>


            <div ref={waitingForDriverRef} className="fixed w-full z-[60] translate-y-full bg-white l bottom-0 p-3">
                <WaitingForDriver
                 ride={ride}
                 />
            </div>
        </div>
     );
}

export default Home;