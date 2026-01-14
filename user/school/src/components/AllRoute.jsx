import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Help from '../Pages/Help'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Login from './Login'

const AllRoute = () => {
  return (
    <>
    <Header/>
    <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/help' element={<Help/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/login' element={<Login/>}/>
</Routes>
    <Footer/>
    
    </>
  )
}

export default AllRoute