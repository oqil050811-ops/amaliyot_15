
import React, { useState } from 'react'

import Select from '../assets/Map Marker.png'
import Menu from '../assets/Menu.png'
import Inv from '../assets/Invoice.png'
import Icon from '../assets/Icons (3).png'

import Burger from '../assets/Rectangle 336.png'
import Blini from '../assets/Rectangle 336 (1).png'
import Mas from '../assets/Rectangle 336 (2).png'
import Sup from '../assets/Rectangle 336 (4).png'
import Frame from '../assets/Frame 40.png'
import Items from '../assets/Title + Items + Button.png'
import Card from '../assets/Card (1).png'
import Send from '../assets/Image (29).png'
import Fish from '../assets/Image (30).png'

function Section() {

  const [start, setStart] = useState(0)

  const foods = [
    {
      img: Burger,
      name: 'Cheese Burger',
      place: 'Burger Arena',
      price: '$3.88'
    },
    {
      img: Blini,
      name: 'Dancaker',
      place: 'Cake World',
      price: '$1.99'
    },
    {
      img: Mas,
      name: 'Toffes Cake',
      place: 'Burger Arena',
      price: '$1.99'
    },
    {
      img: Sup,
      name: 'Thai Soup',
      place: 'Cake Foody man',
      price: '$2.79'
    },
    {
      img: Frame,
      name: 'Crispy Sandwitch',
      place: 'Fastfood Dinea',
      price: '$3.00'
    }
  ]

  const next = () => {
    setStart((start + 1) % foods.length)
  }

  const prev = () => {
    setStart((start - 1 + foods.length) % foods.length)
  }

  return (
    <div className='min-h-screen bg-gradient-to-t from-white to-[#FFCE67]'>

      <div>

        <h1 className='text-center text-[#F17228] text-4xl mt-15 pt-10 font-bold'>
          How does it work
        </h1>

        <div className='flex flex-wrap gap-4 justify-center items-center mt-10'>

          <div className='w-60 flex flex-col items-center'>
            <img src={Select} alt="" />

            <div>
              <h1 className='font-bold text-center'>Select location</h1>
              <p className='text-center'>
                Choose the location where your food will be delivered.
              </p>
            </div>
          </div>

          <div className='w-60 flex flex-col items-center'>
            <img src={Menu} alt="" />

            <div>
              <h1 className='font-bold text-center'>Choose order</h1>
              <p className='text-center'>
                Check over hundreds of menus to pick your favorite food
              </p>
            </div>
          </div>

          <div className='w-60 flex flex-col items-center'>
            <img src={Inv} alt="" />

            <div>
              <h1 className='font-bold text-center'>Pay advanced</h1>
              <p className='text-center'>
                It's quick, safe, and simple. Select several methods of payment
              </p>
            </div>
          </div>

          <div className='w-60 flex flex-col items-center'>
            <img src={Icon} alt="" />

            <div>
              <h1 className='font-bold text-center'>Enjoy meals</h1>
              <p className='text-center'>
                Food is made and delivered directly to your home.
              </p>
            </div>
          </div>

        </div>

      </div>

      <h1 className='text-center mt-15 text-3xl font-bold pb-20'>
        Popular items
      </h1>

      <div className='flex items-center justify-center gap-4 px-4 pb-10'>

        <button
          onClick={prev}
          className='bg-[#FFB20E] w-15 h-15 shrink-0 rounded-full text-white cursor-pointer text-xl'
        >
          L
        </button>

        {foods.map((food, index) => {
          const item = foods[(start + index) % foods.length]

          return (
            <div
              key={item.name}
              className='w-49 shrink-0'
            >

              <img
                src={item.img}
                alt=""
                className='w-50 h-55 mb-5 rounded-2xl object-cover'
              />

              <h1 className='font-bold mb-2'>
                {item.name}
              </h1>

              <p className='text-[#FFB30E] mb-2'>
                {item.place}
              </p>

              <p className='font-bold mb-2'>
                {item.price}
              </p>

              <button className='py-4 bg-[#F17228] w-48 rounded-2xl text-white cursor-pointer'>
                Order Now
              </button>

            </div>
          )
        })}

        <button
          onClick={next}
          className='bg-[#FFB20E] w-15 h-15 shrink-0 rounded-full text-white cursor-pointer text-xl'
        >
          R
        </button>

      </div>

      <div>
        <img src={Items} alt="" />
      </div>

      <div className='mt-15'>
        <img src={Card} alt="" />
      </div>

      <div className='flex items-center justify-center'>

        <div className='bg-[#ffffff] w-100 px-5 py-5 rounded-2xl'>

          <h1 className='font-bold text-3xl w-70 mb-4'>Best deals <span className='text-[#FFB30E]'>Crispy Sandwiches</span></h1>
          <p className='text-[#616161B0] w-90 mb-10'>Enjoy the large size of sandwiches. Complete perfect slice of sandwiches.</p>

          <button className='bg-[#FF8A00] text-white text-center px-30 rounded-2xl shadow-md overflow-hidden cursor-pointer py-4 shadow-[#FFB800]'>Proceed to order</button>

        </div>

        <img src={Send} alt="" className='w-165 h-68 rounded-2xl' />

      </div>

      <div className='flex items-center justify-center  mt-40'>
        
        <img src={Fish} alt="" className='w-165 h-68 rounded-2xl' />


        <div className='bg-[#ffffff] w-100 px-5 py-5 rounded-2xl'>

          <h1 className='font-bold text-3xl w-70 mb-4'>Celebrate  parties with <span className='text-[#FFB30E]'>Fried Chicken</span></h1>
          <p className='text-[#616161B0] w-90 mb-10'>Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.</p>

          <button className='bg-[#FF8A00] text-white text-center px-30 rounded-2xl shadow-md overflow-hidden cursor-pointer py-4 shadow-[#FFB800]'>Proceed to order</button>

        </div>

      </div>

    </div>
  )
}

export default Section
