import React from 'react'
import {RiArrowDownWideLine,RiTimerLine,RiDashboard3Line,RiBookletLine ,RiLogoutBoxRLine,RiMapPinLine,RiMapPin2Fill,RiBankCardLine,RiMoneyRupeeCircleLine,RiHome4Line  } from '@remixicon/react'


const CaptainDetails = () => {
  return (
    <div>
      
          <div className='flex items-center justify-between'>
            <div  className=' flex items-center gap-3 justify-start' >
              <img className='h-25 w-25 object-cover rounded-full' src="https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg" alt="" />
              <h4 className='text-lg  font-medium'>Zuber Khan</h4>
            </div>
            <div>
              <h4 className='text=lg font-semibold flex gap-1'> < RiMoneyRupeeCircleLine/>295</h4>
              <p className='text-lg  text-gray-600'>Earned</p>
            </div>
           </div>


           <div className='flex p-3 mt-6 bg-gray-300 rounded-xl  justify-center gap-5 items-start'>
            
            <div clssName='text-center'>
         <i className='text-3xl mb-2 font-thin'> <RiTimerLine/></i>
           <h5 className='text-lg font-medium text-gray-600'>10.5</h5>
           <p className='text-sm  text-gray-500'>Hours Online</p>
            </div>
          
            <div classame='text-center'>
          <i className='text-3xl mb-2 font-thin'>    <RiDashboard3Line /></i>
              <h5 className='text-lg font-medium text-gray-600'>10.5</h5>
              <p className='text-sm  text-gray-500'>Hours Online</p>
            </div>
            
            <div className='text-center'>
              
         <i className='text-3xl mb-2 font-thin'><RiBookletLine /></i>
              <h5 className='text-lg font-medium text-gray-600'>10.5</h5>
              <p className='text-sm  text-gray-600'>Hours Online</p>     
            </div>
           </div>
    </div>
  )
}

export default CaptainDetails
