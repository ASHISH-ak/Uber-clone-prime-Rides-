import React from 'react';
import {
  FaTachometerAlt,
  FaUserFriends,
  FaCar,
  FaMapMarkedAlt,
  FaMoneyBillWave,
  FaSignOutAlt
} from 'react-icons/fa';

const AdminSidebar = ({ onSectionChange }) => {
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    // You can redirect or reload based on your app structure
    window.location.href = '/admin-login'; // redirect to login page
    // OR
    // window.location.reload(); // just reload the page
  };

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col shadow-lg">
      <div className="text-2xl font-bold p-6 border-b border-gray-700">
        Admin Panel
      </div>
      <nav className="flex-1 p-4 space-y-4">
        <button
          onClick={() => onSectionChange('dashboard')}
          className="flex items-center gap-3 text-lg hover:bg-gray-800 p-3 rounded-md transition w-full text-left"
        >
          <FaTachometerAlt />
          Dashboard
        </button>

        <button
          onClick={() => onSectionChange('users')}
          className="flex items-center gap-3 text-lg hover:bg-gray-800 p-3 rounded-md transition w-full text-left"
        >
          <FaUserFriends />
          Users
        </button>

        <button
          onClick={() => onSectionChange('drivers')}
          className="flex items-center gap-3 text-lg hover:bg-gray-800 p-3 rounded-md transition w-full text-left"
        >
          <FaCar />
          Drivers
        </button>

        <button
          onClick={() => onSectionChange('rides')}
          className="flex items-center gap-3 text-lg hover:bg-gray-800 p-3 rounded-md transition w-full text-left"
        >
          <FaMapMarkedAlt />
          Rides
        </button>

        <button
          onClick={() => onSectionChange('pricing')}
          className="flex items-center gap-3 text-lg hover:bg-gray-800 p-3 rounded-md transition w-full text-left"
        >
          <FaMoneyBillWave />
          Pricing
        </button>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-lg hover:bg-red-600  p-3 rounded-md transition w-full text-left"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
