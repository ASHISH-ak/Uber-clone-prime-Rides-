import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.svg";
import { CaptainDataContext } from '../context/CaptainContext';
import axios from 'axios';

const Captainsignup = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vehicleColor, setVehicleColor] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [vehicleCapacity, setVehicleCapacity] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const { captain, setCaptain } = React.useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const captainData = {
      fullname: { firstname: firstName, lastname: lastName },
      email,
      password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }
    };

    try {
      const res = await axios.post("http://localhost:5000/captain/register", captainData);
      if (res.status === 201) {
        const data = res.data;
        setCaptain(data.captain);
        navigate("/captain-login");
      }
    } catch (error) {
      console.error("Captain registration failed:", error);
      setErrorMsg("Something went wrong. Try using a different email.");
    }

    // Clear form fields
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setVehicleCapacity("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleType("");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="flex flex-col items-center mb-6">
          <img src={Logo} alt="Logo" className="w-44 mb-3" />
          <h2 className="text-2xl font-bold">Captain Sign Up</h2>
        </div>
        <form onSubmit={submitHandler}>
          <div className="mb-4">
            <label className="text-lg font-medium">Full Name</label>
            <div className="flex gap-4 mt-2">
              <input
                required
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setErrorMsg('');
                }}
                className="bg-gray-200 rounded px-4 py-2 w-1/2 text-lg"
              />
              <input
                required
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setErrorMsg('');
                }}
                className="bg-gray-200 rounded px-4 py-2 w-1/2 text-lg"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="text-lg font-medium">Email</label>
            <input
              required
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg('');
              }}
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>
          <div className="mb-6">
            <label className="text-lg font-medium">Password</label>
            <input
              required
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrorMsg('');
              }}
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>

          <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>
          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2  text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Color'
              value={vehicleColor}
              onChange={(e) => {
                setVehicleColor(e.target.value);
                setErrorMsg('');
              }}
            />
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2  text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Plate'
              value={vehiclePlate}
              onChange={(e) => {
                setVehiclePlate(e.target.value);
                setErrorMsg('');
              }}
            />
          </div>
          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2  text-lg placeholder:text-base'
              type="number"
              placeholder='Vehicle Capacity'
              value={vehicleCapacity}
              onChange={(e) => {
                setVehicleCapacity(e.target.value);
                setErrorMsg('');
              }}
            />
            <select
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2  text-lg placeholder:text-base'
              value={vehicleType}
              onChange={(e) => {
                setVehicleType(e.target.value);
                setErrorMsg('');
              }}
            >
              <option value="" disabled>Select Vehicle Type</option>
              <option value="car">Car</option>
              <option value="auto">Auto</option>
              <option value="moto">Moto</option>
            </select>
          </div>

          {/* Error message block */}
          {errorMsg && (
            <div className="text-red-600 text-sm mb-4 text-center">
              {errorMsg}
            </div>
          )}

          <button className="bg-black text-white font-semibold rounded px-4 py-2 w-full text-lg">
            Register Captain
          </button>
        </form>
        <p className="text-center mt-4">
          Already have an account? <Link className="text-blue-600" to="/captain-login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Captainsignup;
