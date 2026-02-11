import React from 'react'
import Foter from './components/Footer/Foter'
import Header from './components/Header/Header'
import {Outlet} from 'react-router-dom'

function Layout () {
  return (
    <div>
        <Header />
        <Outlet />
        <Foter />

      
    </div>
  )
}

export default Layout
