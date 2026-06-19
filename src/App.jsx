import React from 'react'
import NavBar from './module/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './module/Footer'

export default function App() {
  return (
    <div >
      <NavBar/>

      <div>
        <Outlet/>
      </div>

      <Footer/>
    </div>
  )
}
