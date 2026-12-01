import React, { useRef, useState } from 'react'
import {RiArrowDownWideLine,RiTimerLine,RiDashboard3Line,RiBookletLine ,RiLogoutBoxRLine,RiMapPinLine,RiMapPin2Fill,RiBankCardLine,RiMoneyRupeeCircleLine,RiHome4Line  } from '@remixicon/react'
import {Link} from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import ConfirmRidePopUp from '../components/ConfirmRidePopUp'



const CaptainHome = () => {



  const [ridePopUpPanel,setRidePopUpPanel]=useState(true)
  const ridePopUpPanelRef=useRef(null)
  const [confirmRidePopUpPanel,setConfirmRidePopUpPanel]=useState(false)
  const confirmRidePopUpPanelRef=useRef(null)

    useGSAP(function(){
   if(ridePopUpPanel){
     gsap.to(ridePopUpPanelRef.current,{
      transform:'translateY(0)'
    })
   }else{
     gsap.to(ridePopUpPanelRef.current,{
      transform:'translateY(100%)'
    })
   }
  },[ridePopUpPanel])


     useGSAP(function(){
   if(confirmRidePopUpPanel){
     gsap.to(confirmRidePopUpPanelRef.current,{
      transform:'translateY(0)'
    })
   }else{
     gsap.to(confirmRidePopUpPanelRef.current,{
      transform:'translateY(100%)'
    })
   }
  },[confirmRidePopUpPanel])


  return (
      <div className='h-screen'>
        
        <div className='fixed p-3 top-0 flex items-center justify-between w-full'>
                <img
          className="w-20 rounded-full "
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYmpJmbk2wqQbuNMY9HE0AufgSHWliBHoMbwEod06kZw&s=10"
          alt="RideX"
        />
          
           <Link to="/home" className=' h-20  w-20 bg-white flex items-center justify-center rounded-full text-lg font-bold  '>
            <RiLogoutBoxRLine />
        </Link>
       
       </div>
     
      <div className='h-3/5'>
           <img className='h-full w-full object-cover' src=" https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="hhome_image"/>
      </div>
           
           <div className='h-2/5 p-6'>
             
             <CaptainDetails/>

           </div>

           <div ref={ridePopUpPanelRef}className='fixed  z-10 w-full translate-y-full bg-white bottom-0 px-3 py-6 pt-12 '>
            <RidePopUp setRidePopUpPanel={setRidePopUpPanel}  setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}/>
        </div>
           
           <div ref={confirmRidePopUpPanelRef}className='fixed h-screen z-10 w-full translate-y-full bg-white bottom-0 px-3 py-6 pt-12 '>
            <ConfirmRidePopUp setConfirmRidePopUpPanel={setConfirmRidePopUpPanel} setRidePopUpPanel={setRidePopUpPanel}/>
        </div>
         
      </div>
  )
}

export default CaptainHome
