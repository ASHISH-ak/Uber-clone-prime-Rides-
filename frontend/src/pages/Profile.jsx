import React from 'react';

const Profile = () => {
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    return <div className="p-6 text-red-500 text-lg">User not found. Please login.</div>;
  }

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md text-center">
        {/* Profile Image */}
        <img
          src="https://www.bing.com/th/id/OIP.lvzPu-WOW4Iv7QyjP-IkrgHaHa?w=150&h=150&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
          alt="User"
          className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-blue-200 shadow-md mb-4"
        />

        {/* User Info */}
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          {user.fullname?.firstname} {user.fullname?.lastname}
        </h2>
        <p className="text-gray-600 text-sm mb-6">{user.email}</p>

        {/* Extra User Info Section */}
        <div className="text-left space-y-2 border-t border-gray-200 pt-4">
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">First Name:</span>
            <span className="text-gray-800">{user.fullname?.firstname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Last Name:</span>
            <span className="text-gray-800">{user.fullname?.lastname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Email:</span>
            <span className="text-gray-800">{user.email}</span>
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
        <div className="flex justify-around items-center py-3">
          <a href="/" className="flex flex-col items-center text-blue-600">
            <i className="ri-home-fill text-2xl"></i>
            <span className="text-xs mt-1">Home</span>
          </a>

          <a href="/book" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-book-line text-2xl"></i>
            <span className="text-xs mt-1">Book</span>
          </a>

          <a href="/activity" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-notification-line text-2xl"></i>
            <span className="text-xs mt-1">Activity</span>
          </a>

          <a href="/profile" className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <i className="ri-user-line text-2xl"></i>
            <span className="text-xs mt-1">Profile</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;
