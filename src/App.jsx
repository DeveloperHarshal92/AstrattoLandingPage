import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Service from "./pages/Service";
import About from "./pages/About";
import ContactUs from './pages/ContactUs';

const App = () => {
  return (
    <div className='font-ptsans overflow-x-hidden'> 
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/service' element={<Service/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contactUs' element={<ContactUs/>}/>
      </Routes>
    </div>
  )
}

export default App