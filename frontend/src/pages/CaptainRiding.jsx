import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link, useLocation } from 'react-router-dom'
import FinishRide from '../components/FinishRide';
import LiveTracking from '../components/LiveTracking';


function CaptainRiding() {

    const [ finishRidePanel, setFinishRidePanel ] = useState(false)
    const finishRidePanelRef = useRef(null)
    const location = useLocation()
    const rideData = location.state?.ride

    useGSAP(function () {
        if (finishRidePanel) {
            gsap.to(finishRidePanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(finishRidePanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [ finishRidePanel ])
    return (
        <div className='h-screen '>
        <div className='h-4/5'>
           <LiveTracking/>
        </div>
        <div className='h-1/5 px-10 flex items-center justify-between  w-200 m-auto'
        onClick={() => {
            setFinishRidePanel(true)
        }}>
           <h4 className='text-xl font-semibold'>1km Away</h4>
          <button className='bg-green-600 text-white font-semibold p-3 px-10 rounded-lg'>Complete Ride</button>
        </div>
        <div ref={finishRidePanelRef} className='fixed w-full z-[500] bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
                <FinishRide
                    ride={rideData}
                    setFinishRidePanel={setFinishRidePanel} />
            </div>
    </div>
      );
}

export default CaptainRiding;