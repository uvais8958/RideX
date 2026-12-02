import React, { useRef, useState } from 'react'
import {RiArrowDownWideLine,RiTimerLine,RiArrowUpWideLine,RiDashboard3Line,RiBookletLine ,RiLogoutBoxRLine,RiMapPinLine,RiMapPin2Fill,RiBankCardLine,RiMoneyRupeeCircleLine,RiHome4Line  } from '@remixicon/react'
import {Link} from 'react-router-dom'
import FinishRide from '../components/FinishRide'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap'

const CaptainRiding = () => {

const [finishRidePanel,setFinishRidePanel]=useState(false)
const finishRidePanelRef=useRef(null)
    useGSAP(function(){
      if(finishRidePanel){
        gsap.to(finishRidePanelRef.current,{
          transform:'translateY(0)'
        })
      }
      else{
      gsap.to(finishRidePanelRef.current,{
        transform:'translateY(100%)'
      })
      }
    },[finishRidePanel])
  return (
     <div className='h-screen'>

         
        
        <div className='fixed p-3 top-0 flex items-center justify-between w-full'>
                <img
          className="w-20 rounded-full "
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYmpJmbk2wqQbuNMY9HE0AufgSHWliBHoMbwEod06kZw&s=10"
          alt="RideX"
        />
          
           <Link to="/Captain-home" className=' h-20  w-20 bg-white flex items-center justify-center rounded-full text-lg font-bold  '>
            <RiLogoutBoxRLine />
        </Link>
       
       </div>
     
      <div className='h-4/5'>
           <img className='h-full w-full object-cover' src=" https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="hhome_image"/>
      </div>
           
           <div className=' flex items-center justify-between relative h-1/5 p-6 bg-yellow-400'
           onClick={()=>{
            setFinishRidePanel(true)
           }}>
                        <h5 className='p-1 text-center w-full absolute top-0 ' onClick={()=>{
                                      
                            }}>< RiArrowUpWideLine /></h5>

           <h4 className='text-xl font-semibold'>4km away </h4>
             <button className=' bg-green-500  text-white font-semibold p-3 px-10 rounded-lg'>Complete Ride</button>

           </div> 

               <div ref={finishRidePanelRef}className='fixed  z-10 w-full translate-y-full bg-white bottom-0 px-3 py-6 pt-12 '>
            <FinishRide setFinishRidePanel={setFinishRidePanel} />
        </div>
          
         
      </div>
  )
}

export default CaptainRiding;
