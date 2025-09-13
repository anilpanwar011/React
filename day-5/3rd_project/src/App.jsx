import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './comman/Header'
import Footer from './comman/Footer'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      
<div className=''>
  <img src="https://static5.lenskart.com/media/uploads/1920x520-desktop-banner.png" alt="" />
</div>
  
    
    <Footer/>
    </>
  )
}

export default App
