import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.svg";
import axios from "axios";
import { UserDataContext } from '../context/UserContext';

const Userlogin = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserDataContext);

  useEffect(() => {
    console.log("Updated User Context:", user);
  }, [user]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const userData = { email, password: pass };

    try {
      const res = await axios.post("http://localhost:5000/user/login", userData);
      if (res.status === 201) {
        const data = res.data;
        console.log("Login Response Data:", data);

        setUser(prevUser => ({
          ...prevUser,
          email: data.user.email,
          fullname: {
            firstname: data.user.fullname.firstname,
            lastname: data.user.fullname.lastname
          },
          id: data.user._id
        }));

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        navigate('/');
      }
    } catch (error) {
      console.error("Login failed", error);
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
          <h2 className="text-2xl font-bold">Login</h2>
        </div>
        <form onSubmit={submitHandler}>
          <div className="mb-4">
            <label className="text-lg font-medium">Email</label>
            <input 
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMsg('');
              }}
              required
              placeholder="email@example.com"
              className="bg-gray-200 mt-2 rounded px-4 py-2 w-full text-lg"
            />
          </div>
          <div className="mb-4">
            <label className="text-lg font-medium">Password</label>
            <input
              type="password"
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                setErrorMsg('');
              }}
              required
              placeholder="••••••••"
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
          New Here? <Link className="text-blue-600" to="/register">Create new Account</Link>
        </p>
        <div className='text-center'>
          or
        </div>
        <p className="text-center mt-4">
          Admin ? <Link className="text-blue-600" to="/admin-login">Click Here to Login</Link>
        </p>

      </div>
    </div>
  );
};

export default Userlogin;
