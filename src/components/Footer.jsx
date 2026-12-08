
import React from 'react'

function Footer() {
  return (
    <footer className='bg-[#212121] text-white py-20'>

      <div className='max-w-5xl mx-auto px-6'>

        <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>

          <div>
            <h1 className='font-bold mb-5'>Company</h1>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>About us</p>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Team</p>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Careers</p>
            <p className='text-sm text-gray-300 cursor-pointer'>Blog</p>
          </div>

          <div>
            <h1 className='font-bold mb-5'>Contact</h1>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Help & Support</p>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Partner with us</p>
            <p className='text-sm text-gray-300 cursor-pointer'>Ride with us</p>
          </div>

          <div>
            <h1 className='font-bold mb-5'>Legal</h1>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Terms & Conditions</p>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Refund & Cancellation</p>
            <p className='text-sm text-gray-300 mb-2 cursor-pointer'>Privacy Policy</p>
            <p className='text-sm text-gray-300 cursor-pointer'>Cookie Policy</p>
          </div>

          <div>
            <h1 className='text-xs font-bold text-gray-400 mb-6'>FOLLOW US</h1>

            <div className='flex gap-4 text-gray-500 mb-7'>
              <span className='cursor-pointer'>◎</span>
              <span className='cursor-pointer'>●</span>
              <span className='cursor-pointer'>L</span>
            </div>

            <h1 className='text-sm font-bold text-gray-300 mb-6'>
              Receive exclusive offers in your mailbox
            </h1>

            <div className='flex gap-2'>
              <div className='flex items-center bg-[#424242] rounded-md px-3 py-3 w-full'>
                <span className='text-gray-400 mr-2'>✉</span>
                <input
                  type="email"
                  placeholder='Enter Your email'
                  className='bg-transparent outline-none text-sm w-full text-white placeholder:text-gray-400'
                />
              </div>

              <button className='bg-[#FFAE00] text-white font-bold text-xs px-5 rounded-lg shadow-lg shadow-yellow-500/30 cursor-pointer hover:bg-orange-500'>
                Subscribe
              </button>
            </div>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
