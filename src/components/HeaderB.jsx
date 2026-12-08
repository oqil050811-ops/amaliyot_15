import React from 'react'
import { useTranslation } from 'react-i18next'
import Image from '../assets/Image Base.png'

function HeaderB() {
  return (
    <div className='bg-[#FFAE00] flex px-2 pt-5 min-h-screen justify-center '>

        <div className='mt-20 mr-10'>

            <h1 className='text-6xl text-white font-semibold'>Are you starving?</h1>
            <p className='mt-2'>Within a few clicks, find meals that are accessible near you</p>

            <div className='bg-[#ffffff] w-120 px-2 py-2 mt-4 rounded-2xl'>

                <button className='text-[#F17228] bg-[#F172281A] py-2 px-5 ml-2 mt-2 mr-2 cursor-pointer'>Delivery</button>

                <button className='text-[#757575] py-2 px-5 ml-2 mt-2 mr-2 cursor-pointer'>Pickup</button>

                <div>
                    <input type="text" placeholder='Enter Your Address' className='mt-5 ml-2 bg-[#F5F5F5] pl-10 pr-5 pt-2 pb-2'/>
                    <button className='bg-[#F65900] text-white px-8 py-3 rounded-2xl ml-4 cursor-pointer'>Find Food</button>
                </div>

            </div>

        </div>

        <img src={Image} alt="" className='w-100 h-90' />
      
    </div>
  )
}

export default HeaderB
