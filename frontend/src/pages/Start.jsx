import React from 'react';
import styles from '../home.module.css'; // Import CSS module
import uberimg from "../assets/uberimg.webp";
import Logo from "../assets/logo.svg";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



const Start = () => {

  const navigate = useNavigate();
  return (
    <div className={styles.homeContainer}>
      {/* Navbar */}
      {/* <nav className={`${styles.navbar} flex justify-between items-center px-6 py-4 bg-black`}>
    <h2 className="text-white text-2xl font-bold">Prime Rides</h2>
    
    <div className={` flex gap-6 items-center`}>
    <Link 
    to="/login" 
    id="login"
    className="text-white hover:text-gray-300 transition-colors duration-200"
>
    Login/Signup
</Link>
<Link 
    to="/captain-login" 
    id='captain'
    className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 font-medium"
>
    Become Driver
</Link>
    </div>
</nav> */}

<nav className={`${styles.navbar} flex justify-between items-center px-6 py-4 bg-black`}>
  <h2 className="text-white text-2xl font-bold">Prime Rides</h2>

  {/* Auth logic here */}
  <div className="flex gap-6 items-center">
    {localStorage.getItem('token') && localStorage.getItem('user') ? (
      <>
        <div className="flex items-center gap-4">
          <span className="text-white font-medium">
            Hi, {JSON.parse(localStorage.getItem('user'))?.fullname?.firstname}
          </span>
          <button
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              navigate('/');
            }}
            className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors duration-200 font-medium"
          >
            Logout
          </button>
        </div>
      </>
    ) : (
      <>
        <Link
          to="/login"
          id="login"
          className="text-white hover:text-gray-300 transition-colors duration-200"
        >
          Login/Signup
        </Link>
        <Link
          to="/captain-login"
          id="captain"
          className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 font-medium"
        >
          Become Driver
        </Link>
      </>
    )}
  </div>
</nav>


      {/* Main Content */}
     
      <div className="max-w-6xl mx-auto px-4 py-8">
  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-8">
    {/* Left Panel */}
    <div className="flex-1 space-y-6">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-gray-900">
          Ready for Your Next Adventure?
        </h1>
        <p className="text-lg text-gray-600">
          Where would you like to go today? Let's make it happen!
        </p>
      </div>

      <div className="space-y-4">
        <div 
          className="flex items-center bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-400 transition-all cursor-pointer"
          onClick={() => navigate('/book')}
        >
          <i className="ri-map-pin-line text-2xl text-blue-500 mr-3"></i>
          <input 
            type="text" 
            placeholder="Current location" 
            className="flex-1 outline-none bg-transparent"
            readOnly
          />
        </div>

        <div 
          className="flex items-center bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-400 transition-all cursor-pointer"
          onClick={() => navigate('/book')}
        >
          <i className="ri-flag-line text-2xl text-red-500 mr-3"></i>
          <input 
            type="text" 
            placeholder="Destination" 
            className="flex-1 outline-none bg-transparent"
            readOnly
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/book" 
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold 
                     hover:shadow-lg transition-all text-center"
        >
          Request Now
        </Link>
        <Link 
          to="/book" 
          className="border-2 border-blue-500 text-blue-600 px-8 py-4 rounded-xl font-semibold 
                     hover:bg-blue-50 transition-all text-center"
        >
          Schedule for Later
        </Link>
      </div>

      <p className="text-sm text-gray-500 mt-4">
        🛡️ All rides include COVID-19 safety measures and 24/7 support
      </p>
    </div>

    {/* Right Panel */}
    <div className="flex-1 hidden md:block">
      <img 
        src={uberimg} 
        alt="Happy travel experience" 
        className="rounded-2xl shadow-xl transform hover:scale-105 transition-all"
      />
    </div>
  </div>
</div>






    {/* this is for footer */}
    <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
    <div className="flex justify-around items-center py-3">
        {/* Home Button */}
        <a href="/" className="flex flex-col items-center text-blue-600">
            <i className="ri-home-fill text-2xl"></i>
            <span className="text-xs mt-1">Home</span>
        </a>

        {/* Book Button */}
        <a href="/book" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-book-line text-2xl"></i>
            <span className="text-xs mt-1">Book</span>
        </a>

        {/* Activity Button */}
        <a href="/activity" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-notification-line text-2xl"></i>
            <span className="text-xs mt-1">Activity</span>
        </a>

        {/* Profile Button */}
        <a href="/profile" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-user-line text-2xl"></i>
            <span className="text-xs mt-1">Profile</span>
        </a>
    </div>
</div>
    </div>
  );
}

export default Start;
