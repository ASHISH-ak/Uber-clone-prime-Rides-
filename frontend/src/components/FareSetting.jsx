import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FareSettings = () => {
  const [fares, setFares] = useState({});

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/fare-config')
      .then(res => setFares(res.data));
  }, []);

  const handleChange = (type, field, value) => {
    setFares(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
  };

  const handleSave = async (type) => {
    await axios.put(`http://localhost:5000/api/admin/fare-config/${type}`, fares[type]);
    alert(`${type} fare updated`);
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold text-center mb-4">Fare Settings</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {['car', 'auto', 'moto'].map(type => (
          <div key={type} className="border rounded p-4 shadow">
            <h3 className="text-lg font-semibold capitalize text-center mb-2">{type}</h3>
            <label>Base Fare</label>
            <input
              type="number"
              value={fares[type]?.baseFare || ''}
              onChange={(e) => handleChange(type, 'baseFare', e.target.value)}
              className="w-full border px-2 py-1 mb-2"
            />
            <label>Per KM Rate</label>
            <input
              type="number"
              value={fares[type]?.perKmRate || ''}
              onChange={(e) => handleChange(type, 'perKmRate', e.target.value)}
              className="w-full border px-2 py-1 mb-2"
            />
            <label>Per Minute Rate</label>
            <input
              type="number"
              value={fares[type]?.perMinuteRate || ''}
              onChange={(e) => handleChange(type, 'perMinuteRate', e.target.value)}
              className="w-full border px-2 py-1 mb-4"
            />
            <button onClick={() => handleSave(type)} className="w-full bg-blue-600 text-white py-1 rounded">
              Save
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FareSettings;
