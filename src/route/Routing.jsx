import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import AllProduct from '../pages/AllProduct'
import Contact from '../pages/Contact'
import Navbar from '../component/Navbar'
import TopBar from '../component/TopBar'

function Routing() {
  return (
    <BrowserRouter>
    <TopBar/>
    <Navbar/>

      <Routes> 
        <Route path='/' element={<Home />} />
        <Route path='about' element={<About/>} />
        <Route path='product' element={<AllProduct />} />
        <Route path='contact' element={< Contact/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default Routing