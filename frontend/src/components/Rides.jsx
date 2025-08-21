import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Rides = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/rides');
        setRides(res.data);
      } catch (err) {
        console.error('Error fetching rides:', err);
      }
    };

    fetchRides();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Ride List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-6 border-b">User Name</th>
              <th className="py-3 px-6 border-b">Captain Name</th>
              <th className="py-3 px-6 border-b">Pickup</th>
              <th className="py-3 px-6 border-b">Destination</th>
              <th className="py-3 px-6 border-b">Fare</th>
              <th className="py-3 px-6 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((ride) => (
              <tr key={ride._id} className="hover:bg-gray-50">
                <td className="py-3 px-6 border-b">
                  {ride.user?.fullname?.firstname} {ride.user?.fullname?.lastname}
                </td>
                <td className="py-3 px-6 border-b">
                  {ride.captain
                    ? `${ride.captain.fullname.firstname} ${ride.captain.fullname.lastname}`
                    : 'Not Assigned'}
                </td>
                <td className="py-3 px-6 border-b">{ride.pickup}</td>
                <td className="py-3 px-6 border-b">{ride.destination}</td>
                <td className="py-3 px-6 border-b">₹{ride.fare}</td>
                <td className="py-3 px-6 border-b capitalize">{ride.status}</td>
              </tr>
            ))}
            {rides.length === 0 && (
              <tr>
                <td colSpan="6" className="py-4 text-center text-gray-500">
                  No rides found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Rides;
