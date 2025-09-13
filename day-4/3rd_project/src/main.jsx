import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import About from './About.jsx';
import Gallary from './Gallary.jsx';
import Contact from './Contact.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallary" element={<Gallary />} />
       <Route path="/contact" element={<Contact />} />
      
      
     
      
    </Routes>
  </BrowserRouter>
  </StrictMode>,
)
