import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Heder from './comman/Heder.jsx'
import Demo from './comman/demo.jsx'
import Home from './comman/home.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Heder/>
    <Demo/>
    <Home/>

  </StrictMode>,
)
