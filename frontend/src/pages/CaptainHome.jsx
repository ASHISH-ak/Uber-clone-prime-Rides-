import React, { useRef, useState,useEffect,useContext } from 'react';
import { NavLink } from 'react-router-dom';
import CaptainDetails from '../components/CaptainDetails';
import RidePopUp from '../components/RIdePopUp';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ConfirmRidePopUP from '../components/ConfirmRidePopUp';
import { SocketContext } from "../context/SocketContext";
import axios from 'axios';
import LiveTracking from '../components/LiveTracking';

const CaptainHome = () => {
    const [ridePopUpPanel,setRidePopUpPanel] = useState(false);
    const ridePopUpPanelRef = useRef(null);
    const [confirmRidePopUpPanel,setConfirmRidePopUpPanel] = useState(false);
    const confirmRidePopUpRef = useRef(null);
    const captain = JSON.parse(localStorage.getItem("captain"));
    const {socket} = useContext(SocketContext);
    const [ride,setRide] = useState(null);
    
    useEffect(()=>{
        socket.emit("join",{userType:"captain",userId:captain._id});

        const updateLocation = () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(position => {
                    socket.emit('update-location-captain', {
                        userId: captain._id,
                        location: {
                            ltd: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    })
                })
            }
        }
        const locationInterval = setInterval(updateLocation,10000)
        updateLocation()
    })

    socket.on('new-ride', (data) => {
        setRide(data);
        setRidePopUpPanel(true);
    })

    async function confirmRide() {
        const response = await axios.post(`http://localhost:5000/ride/confirm`, {
            rideId: ride._id,
            captainId: captain._id,
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        setRidePopUpPanel(false);
        setConfirmRidePopUpPanel(true);
    }

    useGSAP(() => {
        gsap.to(confirmRidePopUpRef.current, {
            transform: confirmRidePopUpPanel ? 'translateY(0)' : 'translateY(100%)'
        });
    }, [confirmRidePopUpPanel]);

    useGSAP(() => {
        gsap.to(ridePopUpPanelRef.current, {
            transform: ridePopUpPanel ? 'translateY(0)' : 'translateY(100%)'
        });
    }, [ridePopUpPanel]);

  

    return (
        <div className='h-screen'>
            <div className='h-3/5'>
               <LiveTracking/>
            </div>
            <div className='h-2/5 px-10'>
                <CaptainDetails />
            </div>

            <div ref={ridePopUpPanelRef} className="fixed w-full z-[60] bg-white translate-y-full bottom-0 p-3">
                <RidePopUp
                    ride={ride}
                    confirmRide={confirmRide}
                    setRidePopUpPanel={setRidePopUpPanel}
                    setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
                />
            </div>

            <div ref={confirmRidePopUpRef} className='fixed w-full h-screen z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
                <ConfirmRidePopUP
                    ride={ride}
                    setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
                    setRidePopUpPanel={setRidePopUpPanel}
                />
            </div>

            {/* 👇 Bottom Navigation for Captain 👇 */}
            <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
                <div className="flex justify-around items-center py-3">
                    {/* Home Button */}
                    <NavLink
                        to="/captain-home"
                        className={({ isActive }) =>
                            `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
                        }
                        end
                    >
                        <i className="ri-home-fill text-2xl"></i>
                        <span className="text-xs mt-1">Home</span>
                    </NavLink>

                    {/* Activity Button */}
                    <NavLink
                        to="/captain-activity"
                        className={({ isActive }) =>
                            `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
                        }
                    >
                        <i className="ri-history-line text-2xl"></i>
                        <span className="text-xs mt-1">Activity</span>
                    </NavLink>

                    {/* Profile Button */}
                    <NavLink
                        to="/captain-profile"
                        className={({ isActive }) =>
                            `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
                        }
                    >
                        <i className="ri-user-line text-2xl"></i>
                        <span className="text-xs mt-1">Profile</span>
                    </NavLink>
                </div>
            </div>
            {/* ☝️ Bottom Navigation Ends ☝️ */}
        </div>
    );
};

export default CaptainHome;
