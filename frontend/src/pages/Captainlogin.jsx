import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.svg";
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';

const Captainlogin = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate();
  const { captain, setCaptain } = React.useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const userData = {
      email,
      password: pass,
    };

    try {
      const res = await axios.post("http://localhost:5000/captain/login", userData);
      if (res.status === 200) {
        const data = res.data;
        setCaptain(data.captain);
        console.log(data.captain);
        localStorage.setItem("captain", JSON.stringify(data.captain));
        localStorage.setItem('token', data.token);
        navigate("/captain-home");
      }
    } catch (error) {
      console.error("Captain login failed:", error);
      setErrorMsg("Username or password is incorrect");
    }

    setEmail("");
    setPass("");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="flex flex-col items-center mb-6">
          <img src={Logo} alt="Logo" className="w-44 mb-3" />
          <h2 className="text-2xl font-bold">Captain Login</h2>
        </div>
        <form onSubmit={submitHandler}>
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
          <div className="mb-4">
            <label className="text-lg font-medium">Password</label>
            <input
              required
              type="password"
              placeholder="••••••••"
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                setErrorMsg('');
              }}
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>

          {/* Error Message Display */}
          {errorMsg && (
            <div className="text-red-600 text-sm mb-4 text-center">
              {errorMsg}
            </div>
          )}

          <button className="bg-black text-white font-semibold rounded px-4 py-2 w-full text-lg">
            Login
          </button>
        </form>
        <p className="text-center mt-4">
          Want to become a Captain? <Link className="text-blue-600" to="/captain-register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Captainlogin;
