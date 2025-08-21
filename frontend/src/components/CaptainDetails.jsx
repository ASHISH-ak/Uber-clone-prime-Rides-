import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CaptainDetails() {
  const captain = JSON.parse(localStorage.getItem("captain"));
  const [earnings, setEarnings] = useState(0);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/rides/earnings/${captain._id}`);
        setEarnings(res.data.totalEarnings);
      } catch (error) {
        console.error("Error fetching earnings:", error);
      }
    };

    fetchEarnings();
  }, [captain._id]);

  return (
    <div>
      <div className='flex items-center justify-between  w-80 m-auto'>
        <div className='flex items-center justify-start gap-3 '>
          <img
            className='h-10 w-10 rounded-full object-cover'
            src="https://www.bing.com/th/id/OIP.lvzPu-WOW4Iv7QyjP-IkrgHaHa?w=150&h=150&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
            alt="Captain Avatar"
          />
          <h4 className='text-lg font-medium'>
            {captain.fullname.firstname} {captain.fullname.lastname}
          </h4>
        </div>

        <div>
          <h4 className='text-xl font-semibold'>Rs. {earnings.toFixed(2)}</h4>
          <p className='text-sm text-gray-600'>Earned</p>
        </div>
      </div>

      <div className='flex p-3 mt-6 bg-gray-100 rounded-xl justify-center gap-5 items-start'>
        <div className='text-center'>
          <i className="text-3xl mb-2 font-thin ri-timer-2-line"></i>
          <h5 className='text-lg font-medium'>10.2</h5>
          <p className='text-sm text-gray-600'>Hours Online</p>
        </div>
        <div className='text-center'>
          <i className="text-3xl mb-2 font-thin ri-speed-up-line"></i>
          <h5 className='text-lg font-medium'>10.2</h5>
          <p className='text-sm text-gray-600'>Hours Online</p>
        </div>
        <div className='text-center'>
          <i className="text-3xl mb-2 font-thin ri-booklet-time"></i>
          <h5 className='text-lg font-medium'>10.2</h5>
          <p className='text-sm text-gray-600'>Hours Online</p>
        </div>
      </div>
    </div>
  );
}

export default CaptainDetails;
