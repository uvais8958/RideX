import React from 'react'
import {RiArrowDownWideLine,RiTimerLine,RiDashboard3Line,RiBookletLine ,RiLogoutBoxRLine,RiMapPinLine,RiMapPin2Fill,RiBankCardLine,RiMoneyRupeeCircleLine,RiHome4Line  } from '@remixicon/react'
import {Link} from 'react-router-dom'

const CaptainRiding = () => {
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
     
      <div className='h-3/5'>
           <img className='h-full w-full object-cover' src=" https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="hhome_image"/>
      </div>
           
           <div className='h-2/5 p-6'>
             
          

           </div>  
         
      </div>
  )
}

export default CaptainRiding;
