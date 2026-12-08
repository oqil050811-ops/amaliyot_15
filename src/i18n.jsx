import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        explore: 'Explore',
        contact: 'Contact Us',
        login: 'Login',
      },
      hero: {
        titleWhite: "Let's Dive in",
        titleOrange: 'Music World',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc pharetra, phasellus imperdiet fringilla turpis lectus risus erat. Commodo purus, eu sed suspendisse fermentum',
        shopBtn: 'Shop now',
        cartBtn: 'Add to cart',
        product: 'Wireless Headphones',
      },
    },
  },
  ru: {
    translation: {
      nav: {
        home: 'Главная',
        explore: 'Обзор',
        contact: 'Контакты',
        login: 'Войти',
      },
      hero: {
        titleWhite: 'Погрузитесь в',
        titleOrange: 'Мир Музыки',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc pharetra, phasellus imperdiet fringilla turpis lectus risus erat. Commodo purus, eu sed suspendisse fermentum',
        shopBtn: 'Купить сейчас',
        cartBtn: 'В корзину',
        product: 'Беспроводные наушники',
      },
    },
  },
  uz: {
    translation: {
      nav: {
        home: 'Bosh sahifa',
        explore: 'Kashf etish',
        contact: 'Bog‘lanish',
        login: 'Kirish',
      },
      hero: {
        titleWhite: 'Musiqa olamiga',
        titleOrange: 'Sho‘ng‘ing',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc pharetra, phasellus imperdiet fringilla turpis lectus risus erat. Commodo purus, eu sed suspendisse fermentum',
        shopBtn: 'Xarid qilish',
        cartBtn: 'Savatga qo‘shish',
        product: 'Simsiz quloqchinlar',
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n