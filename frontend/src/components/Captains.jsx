import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Captains = () => {
  const [captains, setCaptains] = useState([]);

  useEffect(() => {
    const fetchCaptains = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/captains');
        setCaptains(res.data);
      } catch (err) {
        console.error('Error fetching captains:', err);
      }
    };

    fetchCaptains();
  }, []);

  const handleView = (captain) => {
    const vehicle = captain.vehicle;

    const vehicleDetails = vehicle
      ? `\nVehicle Type: ${vehicle.vehicleType}\nColor: ${vehicle.color}\nPlate: ${vehicle.plate}\nCapacity: ${vehicle.capacity}`
      : '\nNo vehicle info';

    alert(`Captain Details:\n\nName: ${captain.fullname.firstname} ${captain.fullname.lastname}\nEmail: ${captain.email}${vehicleDetails}`);
  };

  const handleDelete = async (captainId) => {
    const confirmed = window.confirm("Are you sure you want to delete this captain?");
    if (!confirmed) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/captains/${captainId}`);
      setCaptains(prev => prev.filter(c => c._id !== captainId));
    } catch (err) {
      console.error('Error deleting captain:', err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Captain List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-6 border-b">Full Name</th>
              <th className="py-3 px-6 border-b">Email</th>
              <th className="py-3 px-6 border-b">Vehicle Info</th>
              <th className="py-3 px-6 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {captains.map(captain => (
              <tr key={captain._id} className="hover:bg-gray-50">
                <td className="py-3 px-6 border-b align-middle">
                  {captain.fullname.firstname} {captain.fullname.lastname}
                </td>
                <td className="py-3 px-6 border-b align-middle">{captain.email}</td>
                <td className="py-3 px-6 border-b align-middle">
                  {captain.vehicle ? (
                    <div className="leading-relaxed">
                      <div>Type: {captain.vehicle.vehicleType}</div>
                      <div>Color: {captain.vehicle.color}</div>
                      <div>Plate: {captain.vehicle.plate}</div>
                      <div>Capacity: {captain.vehicle.capacity}</div>
                    </div>
                  ) : (
                    <span className="text-gray-500">No vehicle info</span>
                  )}
                </td>
                <td className="py-3 px-6 border-b align-middle">
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => handleView(captain)}
                      className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(captain._id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {captains.length === 0 && (
              <tr>
                <td colSpan="4" className="py-4 text-center text-gray-500">No captains found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Captains;
