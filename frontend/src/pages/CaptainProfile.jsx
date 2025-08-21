import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';

function CaptainProfile() {
  const captain = JSON.parse(localStorage.getItem('captain'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('captain');
    navigate('/captain-login');
  };

  if (!captain) {
    return <div className="p-6 text-red-500 text-lg">Captain not found. Please login.</div>;
  }

  return (
    <div className='p-6 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center'>
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md text-center">
        {/* Profile Image */}
        <img
          src="https://www.bing.com/th/id/OIP.lvzPu-WOW4Iv7QyjP-IkrgHaHa?w=150&h=150&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
          alt="User"
          className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-blue-200 shadow-md mb-4"
        />

        {/* User Info */}
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          {captain.fullname?.firstname} {captain.fullname?.lastname}
        </h2>
        <p className="text-gray-600 text-sm mb-6">{captain.email}</p>

        {/* Personal Info Section */}
        <div className="text-left space-y-2 border-t border-gray-200 pt-4">
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">First Name:</span>
            <span className="text-gray-800">{captain.fullname?.firstname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Last Name:</span>
            <span className="text-gray-800">{captain.fullname?.lastname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Email:</span>
            <span className="text-gray-800">{captain.email}</span>
          </div>
        </div>

        {/* Vehicle Info Section */}
        {captain.vehicle && (
          <div className="text-left space-y-2 border-t border-gray-200 pt-4 mt-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Vehicle Info</h3>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Type:</span>
              <span className="text-gray-800">{captain.vehicle.vehicleType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Color:</span>
              <span className="text-gray-800">{captain.vehicle.color}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Capacity:</span>
              <span className="text-gray-800">{captain.vehicle.capacity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Plate:</span>
              <span className="text-gray-800">{captain.vehicle.plate}</span>
            </div>
          </div>
        )}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition duration-300"
        >
          Logout
        </button>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
        <div className="flex justify-around items-center py-3">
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
          <NavLink
            to="/captain-activity"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`
            }
          >
            <i className="ri-history-line text-2xl"></i>
            <span className="text-xs mt-1">Activity</span>
          </NavLink>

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
    </div>
  );
}

export default CaptainProfile;
