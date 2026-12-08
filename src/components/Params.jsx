
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Greys from '../assets/Image (25).png'
import Vage from '../assets/Image (26).png'
import Img from '../assets/Image (27).png'
import Image from '../assets/Image (28).png'

function Params() {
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

  return (
    <div className='max-w-7xl mx-auto px-6 py-10'>

      <h1 className='text-3xl font-bold mb-8'>Popular Items</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>

        {foods.map((food) => (
          <div key={food.id} onClick={() => navigate(`/food/${food.id}`)} className='bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl '>

            <img src={food.img} alt={food.name} className='w-full h-52 object-cover'/>

            <div className='p-4'>

              <h1 className='font-semibold text-lg mb-3'>{food.name}</h1>

              <button className='text-[#F17228] bg-[#F172281A] py-2 px-4 rounded-lg font-bold'>{food.time}</button>

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Params
