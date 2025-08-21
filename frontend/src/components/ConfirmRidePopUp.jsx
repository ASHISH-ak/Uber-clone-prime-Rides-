import React, { useState } from 'react'
import { Link, Links } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function ConfirmRidePopUP(props) {
    const [ otp, setOtp ] = useState('')
    const navigate = useNavigate()

    const submitHander = async (e) => {
        e.preventDefault()

        const response = await axios.get(`http://localhost:5000/ride/start-ride`, {
            params: {
                rideId: props.ride._id,
                otp: otp
            },
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })

        if (response.status === 200) {
            props.setConfirmRidePopUpPanel(false)
            props.setRidePopUpPanel(false)
            navigate('/captain-riding', { state: { ride: props.ride } })
        }


    }

       

    return (  
        <div>
            <h3 className='text-2xl font-semibold '>Confirm this ride to Start</h3>
            <div className='flex items-center justify-between p-3 border-2 border-yellow-400 rounded-lg  '>
                <div className='flex items-center gap-3 '>
                    <img className='h-12 rounded-full object-cover w-12' src="data:image/png;base64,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" alt="" />
                    <h2 className='text-lg font-medium capitalize'>{props.ride?.user.fullname.firstname}</h2>
                </div>
            </div>
            <div className='flex gap-2 justify-between flex-col items-center'>
                <div className='w-full mt-5'>
                    <div className='flex items-center gap-5 p-3 border-b-2'>
                        <i className="ri-map-pin-user-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>Pickup</h3>
                            <p className='text-sm -mt-1 text-gray-600'>{props.ride?.pickup}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 p-3 border-b-2'>
                        <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>Destination</h3>
                            <p className='text-sm -mt-1 text-gray-600'>{props.ride?.destination}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 p-3'>
                        <i className="ri-currency-line"></i>
                        <div>
                            <h3 className='text-lg font-medium'>Rs.{props.ride?.fare} </h3>
                            <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
                        </div>
                    </div>
                </div>

                <div className='mt-6 w-full'>
                    <form onSubmit={submitHander} >
                        <input
                         value={otp} onChange={(e) => setOtp(e.target.value)}
                         
                         type="text" className='bg-[#eee] px-6 py-4 font-mono text-lg rounded-lg w-full mt-3' placeholder='Enter OTP' />

                        <button to='/captain-riding' className='w-full mt-5 text-lg flex justify-center bg-green-600 text-white font-semibold p-3 rounded-lg'>Confirm</button>
                        <button onClick={() => {
                            props.setConfirmRidePopUpPanel(false);
                            props.setRidePopUpPanel(false);

                            setRidePopUpPanel

                        }} className='w-full mt-2 bg-red-600 text-lg text-white font-semibold p-3 rounded-lg'>Cancel</button>

                    </form>
                </div>
            </div>
        </div>
    );
}



export default ConfirmRidePopUP;