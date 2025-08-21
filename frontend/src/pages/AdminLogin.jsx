import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../assets/logo.svg'; // Replace with your actual logo path
import axios from 'axios';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password: pass,
      });

      if (res.status === 200) {
        const data = res.data;
        localStorage.setItem("adminToken", data.token);
        navigate("/admin");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    }

    setEmail('');
    setPass('');
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="flex flex-col items-center mb-6">
          <img src={Logo} alt="Logo" className="w-44 mb-3" />
          <h2 className="text-2xl font-bold">Admin Login</h2>
        </div>
        <form onSubmit={submitHandler}>
          <div className="mb-4">
            <label className="text-lg font-medium">Email</label>
            <input
              required
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>
          <div className="mb-4">
            <label className="text-lg font-medium">Password</label>
            <input
              required
              type="password"
              placeholder="••••••••"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>
          {error && <div className="text-red-500 text-center mb-4">{error}</div>}
          <button className="bg-black text-white font-semibold rounded px-4 py-2 w-full text-lg">
            Login
          </button>
        </form>
     
      </div>
    </div>
  );
};

export default AdminLogin;
