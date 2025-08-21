import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import Dashboard from '../components/Dashboard';
import DriverStats from '../components/DriverStats';
import FareSettings from '../components/FareSetting';
import Users from '../components/Users';
import Captains from '../components/Captains';
import Rides from '../components/Rides';

function Admin() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar onSectionChange={setActiveSection} />

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {activeSection === 'dashboard' && (
          <>
            <Dashboard />
            <hr className="my-8 border-t-2 border-gray-300" />
            <h3 className="text-2xl font-bold text-center text-gray-700 mb-6">Drivers</h3>
            <DriverStats />
          </>
        )}

        {activeSection === 'pricing' && (
          <>
            <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Fare Settings</h2>
            <FareSettings />
          </>
        )}

{activeSection === 'users' && (
          <>
            <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">User Data :</h2>
            <Users />
          </>
        )}


{activeSection === 'drivers' && (
  <>
    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Captains</h2>
    <Captains />
  </>
)}

{activeSection === 'rides' && (
  <>
    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Rides</h2>
    <Rides />
  </>
)}
      </div>
    </div>
  );
}

export default Admin;
