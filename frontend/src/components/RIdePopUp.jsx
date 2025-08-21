import React from 'react';


function RidePopUp(props) {

    return ( 
        <div>
            <h3 className="text-2xl font-semibold  mb-2 text-center">New Ride Available!</h3>

            <div className='flex items-center justify-between w-65 m-auto '>
                <div className='flex items-center gap-3'>
                     <img className='h-12 rounded-full object-cover w-12'  src="https://www.bing.com/th/id/OIP.lvzPu-WOW4Iv7QyjP-IkrgHaHa?w=150&h=150&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2" alt="" />
                     <h2 className='text-xl font-medium'>{props.ride?.user.fullname.firstname + " " +props.ride?.user.fullname.lastname}</h2>
                </div>
            </div>
            <div className='flex gap-2 justify-between items-center flex-col'>
               
                <div className='w-auto'>
                    <div className='flex items-center gap-5 p-3'>
                        <i className='text-lg ri-map-pin-2-fill'></i>
                        <div>
                            <h3 className='text-lg font-medium'>Pickup</h3>
                            <p className='text-sm text-gray-600 -mt-1'> {props.ride?.pickup}</p>
                        </div>
                    </div>
                    <div  className='flex items-center gap-5 p-3'>
                    <i className='text-lg ri-map-pin-2-fill'></i>
                        <div>
                            <h3 className='text-lg font-medium'>Destination</h3>
                            <p className='text-sm text-gray-600 -mt-1'> {props.ride?.destination}</p>
                        </div>

                    </div>
                    <div  className='flex items-center gap-5 p-3'>
                    <i className='text-lg ri-map-pin-2-fill'></i>
                        <div>
                            <h3 className='text-lg font-medium'>Rs.{props.ride?.fare}</h3>
                            <p className='text-sm text-gray-600 -mt-1'> Cash,Cash</p>
                        </div>

                    </div>

                </div>
                <button onClick={()=>{
                  props.setConfirmRidePopUpPanel(true);
                  props.setRidePopUpPanel(false);
                  props.confirmRide();
                }} className='bg-green-600 text-white font-semibold p-2 rounded-lg w-[100px] self-center'>
                    Confirm 
                </button>

                <button onClick={()=>{
                    props.setRidePopUpPanel(false);
                }} className='bg-gray-400 text-gray-700 font-semibold p-2 rounded-lg w-[100px] self-center'>
                    Ignore 
                </button>
            </div>
        </div>
     );
}

export default RidePopUp;