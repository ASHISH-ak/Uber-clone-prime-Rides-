import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({ users: 0, captains: 0, rides: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-700">Total Users</h2>
        <p className="text-3xl font-bold text-blue-600">{stats.users}</p>
      </div>
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-700">Total Captains</h2>
        <p className="text-3xl font-bold text-green-600">{stats.captains}</p>
      </div>
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-700">Total Rides</h2>
        <p className="text-3xl font-bold text-purple-600">{stats.rides}</p>
      </div>
    </div>
  );
};

export default Dashboard;
