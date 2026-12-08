import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import HeaderB from './components/HeaderB'
import Params from './components/Params'
import ProductDetail from './components/ProductDetail'
import Section from './components/section'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path='/' element={
          <>
            <HeaderB />
            <Params />
            <Section/>
            <Footer/>
          </>
        } />

        <Route path='/food/:id' element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App