
import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import Greys from '../assets/Image (25).png'
import Vage from '../assets/Image (26).png'
import Img from '../assets/Image (27).png'
import Image from '../assets/Image (28).png'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const foods = [
    {
      id: 1,
      img: Greys,
      name: 'Greys Vage',
      time: '6 Days Remaining',
      price: '$12.00',
      description: 'Fresh and delicious food prepared with quality ingredients.',
      category: 'Vegetables',
      rating: '4.8'
    },
    {
      id: 2,
      img: Vage,
      name: 'Fresh Vegetables',
      time: '6 Days Remaining',
      price: '$15.00',
      description: 'Healthy fresh vegetables for your everyday meals.',
      category: 'Vegetables',
      rating: '4.7'
    },
    {
      id: 3,
      img: Img,
      name: 'Special Food',
      time: '6 Days Remaining',
      price: '$18.00',
      description: 'A tasty special meal made with fresh ingredients.',
      category: 'Special',
      rating: '4.9'
    },
    {
      id: 4,
      img: Image,
      name: 'Delicious Meal',
      time: '6 Days Remaining',
      price: '$20.00',
      description: 'Enjoy a delicious meal with amazing flavor.',
      category: 'Popular',
      rating: '4.8'
    }
  ]

  const food = foods.find((item) => item.id === Number(id))

  if (!food) {
    return <h1 className='text-center mt-20 text-3xl'>Food not found</h1>
  }

  return (
    <div className='max-w-6xl mx-auto px-6 py-12'>

      <button
        onClick={() => navigate(-1)}
        className='bg-[#F17228] text-white px-6 py-3 rounded-xl mb-8 cursor-pointer'
      >
        ← Back
      </button>

      <div className='grid md:grid-cols-2 gap-10 items-center'>

        <img
          src={food.img}
          alt={food.name}
          className='w-full h-96 object-cover rounded-3xl shadow-lg'
        />

        <div>

          <p className='text-[#F17228] font-semibold mb-3'>
            {food.category}
          </p>

          <h1 className='text-4xl font-bold mb-5'>
            {food.name}
          </h1>

          <p className='text-gray-600 leading-7 mb-6'>
            {food.description}
          </p>

          <div className='flex gap-5 mb-6'>
            <p className='text-yellow-500 font-semibold'>
              ⭐ {food.rating}
            </p>

            <p className='text-[#F17228] font-semibold'>
              {food.time}
            </p>
          </div>

          <h2 className='text-3xl font-bold text-[#F17228] mb-7'>
            {food.price}
          </h2>

          <button className='bg-[#F17228] text-white px-10 py-4 rounded-xl font-bold hover:bg-orange-600 transition cursor-pointer'>
            Order Now
          </button>

        </div>
      </div>
    </div>
  )
}

export default ProductDetail
