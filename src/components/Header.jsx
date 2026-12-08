import React from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../assets/Logo (5).png'


function Header({ Traslate, setTraslate }) {
  const { t, i18n } = useTranslation()

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  return (
    <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex flex-col items-center cursor-pointer">
        <img src={Logo} alt="" />
      </div>

      <div className="flex items-center gap-4">

        <select onChange={changeLanguage} value={i18n.language} className='px-2.5 py-1.5 rounded-lg text-sm font-semibold border outline-none cursor-pointer transition'>
          <option value="en">EN</option>
          <option value="ru">RU</option>
          <option value="uz">UZ</option>
        </select>

        
        <input type="text" placeholder='Search Food' className="p-2 placeholder:text-[#424242] border-1 border-amber-600 rounded-2xl" />

        <button className="px-5 py-1.5 rounded-lg border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition font-medium cursor-pointer">Login</button>
      </div>
    </header>
     )
}

export default Header