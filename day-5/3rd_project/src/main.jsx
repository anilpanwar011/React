import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import About from './About.jsx'
import Gallery from './Gallery.jsx'
import Content from './Content.jsx'
import Notfound from './comman/Notfound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/content" element={<Content />} />
       <Route path="*" element={<Notfound />} />
      
    </Routes>
  </BrowserRouter>
  </StrictMode>,
)
