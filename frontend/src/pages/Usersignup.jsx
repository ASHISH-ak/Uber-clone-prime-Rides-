import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.svg";
import axios from "axios";
import { UserDataContext } from '../context/UserContext';

const Usersignup = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const newUser = {
      fullname: { firstname: firstName, lastname: lastName },
      email,
      password
    };

    try {
      const res = await axios.post("http://localhost:5000/user/register", newUser);
      if (res.status === 201) {
        const data = res.data;
        console.log(data);
        localStorage.setItem('token', data.token);
        navigate('/login');
      }
    } catch (error) {
      console.error("Signup failed", error);
      if (error.response && error.response.status === 409) {
        setErrorMsg("Email already exists. Please use a different email.");
      } else {
        setErrorMsg("Registration failed. Please try again later.");
      }
    }

    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="flex flex-col items-center mb-6">
          <img src={Logo} alt="Logo" className="w-44 mb-3" />
          <h2 className="text-2xl font-bold">Sign Up</h2>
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
          <div className="mb-4">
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

          {/* Error Message Display */}
          {errorMsg && (
            <div className="text-red-600 text-sm mb-4 text-center">
              {errorMsg}
            </div>
          )}

          <button className="bg-black text-white font-semibold rounded px-4 py-2 w-full text-lg">
            Register
          </button>
        </form>
        <p className="text-center mt-4">
          Already have an account? <Link className="text-blue-600" to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Usersignup;
