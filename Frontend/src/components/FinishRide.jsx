import React from 'react'
import { RiArrowDownWideLine,RiMapPin2Fill,RiMapPinLine,RiMoneyRupeeCircleLine,RiBankCardLine} from '@remixicon/react'
import { Link } from 'react-router-dom'
const FinishRide = (props) => {
  return (
     <div>
       <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={()=>{
                  props. setFinishRidePanel(false)
        }}>< RiArrowDownWideLine /></h5>
        <h3 className='text-2xl font-semibold mb-5'>Finish this ride</h3>
             
         <div className='flex items-center p-4  border-2 border-amber-500 rounded-lg justify-between mt-4 '>
            <div className='flex items-center  gap-3  '>
                <img className='h-25 w-25 object-cover rounded-full' src="https://i.pinimg.com/236x/af/26/28/af26280b0ca305be47df0b799ed1b12b.jpg" alt="" />
             <h2 className='text-lg font-medium'>Zuber Khan</h2>
            </div>
            <h5 className='text-lg font-semibold'>2.2km</h5>
         </div>

             <div className='flex gap-2 items-center flex-col justify-between'>
              <div className='w-full mt-5'>
               <div className='flex text-lg items-center gap-5 p-3 border-b-2'>
                <RiMapPinLine />
                <div>
                   <h3 className='text-lg font-medium'>243601/11-A</h3>
                  <p className='text-sm -mt-1 text-gray-500'>Mohalla sotha,Ghatnta gher,Budaun</p>
                </div>
               
               </div>



                    <div className='flex text-lg items-center gap-5 p-3 border-b-2'>
                   
                      <RiMapPin2Fill />
                <div>
                   <h3 className='text-lg font-medium'>243601/11-A</h3>
                  <p className='text-sm -mt-1 text-gray-500'>Mohalla sotha,Ghatnta gher,Budaun</p>
                </div>


               </div>



               <div className='flex text-lg items-center gap-5 p-3'>
                   
                      <RiBankCardLine /> 
                <div>
                   <h3 className='text-lg font-medium flex mb-1 justify-center items-center p-1 '><div className='flex items-center justify-center gap-5 '><RiMoneyRupeeCircleLine /></div>193.00</h3>
                  <p className='text-sm -mt-1 text-gray-500'>Cash Cash</p>
                </div>
               </div>
               </div>
              
              <div className='mt-6 w-full'>
           
                   
                       <Link to="/captain-home" className='mt-5 flex justify-center bg-green-500 w-full text-white font-semibold p-2 rounded-lg'>Finish Ride</Link>
                         <p className='text-red-500 text-xs mt-6'>click on finish button if you have completed the payment</p>
             
              </div>
              </div>
    </div>
  )
}

export default FinishRide
