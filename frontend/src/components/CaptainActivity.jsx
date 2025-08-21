import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

function CaptainActivity() {
    const [rides, setRides] = useState([]);

    useEffect(() => {
        const captainData = JSON.parse(localStorage.getItem("captain"));
        const fetchRides = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/captain-rides/${captainData._id}`);
                setRides(res.data);
            } catch (err) {
                console.error("Failed to fetch captain rides:", err);
            }
        };
        fetchRides();
    }, []);

    return (
        <div className="flex flex-col min-h-screen pb-20"> {/* add pb-20 to give space for nav */}
            <div className="p-6 flex-grow">
                <h2 className="text-2xl font-bold mb-4">Captain Ride History</h2>
                {rides.length === 0 ? (
                    <p>No rides found.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {rides.map((ride) => (
                            <div key={ride._id} className="border p-4 rounded shadow-md flex items-center justify-between">
                                <div>
                                    <p><strong>Destination:</strong> {ride.destination}</p>
                                    <p><strong>Earned:</strong> ₹{ride.fare}</p>
                                    <p><strong>Status:</strong> {ride.status}</p>
                                </div>
                                {ride.captain?.vehicle?.image && (
                                    <img
                                        src={ride.captain.vehicle.image}
                                        alt="Vehicle"
                                        className="w-32 h-20 object-cover rounded"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* 👇 Bottom Navigation (Same as CaptainHome) 👇 */}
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
}

export default CaptainActivity;
