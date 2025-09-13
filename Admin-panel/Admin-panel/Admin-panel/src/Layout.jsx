import React from 'react'
import Header from './commen/Header'
import Sidebar from './commen/Sidebar'
import { Outlet } from 'react-router-dom'
import Footer from './commen/Footer'

export default function () {
  return (
    <>

      <div className="w-full grid grid-cols-[15%_auto] h-screen">
        <div className=""><Sidebar /></div>
        <div className="">
          <Header />
          <Outlet />
          <Footer/> 
        </div>
      </div>
    </>
  )
}



