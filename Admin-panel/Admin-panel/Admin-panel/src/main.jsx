import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout.jsx'
import Addcolor from './pages/color/Addcolor.jsx'
import Viewcolor from './pages/color/Viewcolor.jsx'
import Home from './pages/Home.jsx'
import ViewMeterials from './pages/material/ViewMeterials.jsx'
import Addmeterials from './pages/material/Addmeterials.JSX'
import ViewUsers from './pages/users/ViewUsers.jsx'
import ContactEnquirys from './pages/enquirys/ContactEnquirys.jsx'
import Newsletters from './pages/enquirys/Newsletters.jsx'
import Addparentcategorys from './pages/parentCategorys/Addparentcategorys.jsx'
import Viewparentcategorys from './pages/parentCategorys/Viewparentcategorys.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />

        <Route path="/dashboard" element={<Layout />} >
          <Route index element={<Home />} />

          <Route path="/dashboard/color/add" element={<Addcolor />} />
          <Route path="/dashboard/color/view" element={<Viewcolor />} />

          <Route path="/dashboard/material/add" element={<Addmeterials />} />
          <Route path="/dashboard/material/view" element={<ViewMeterials />} />

          <Route path="/dashboard/users/view" element={<ViewUsers />} />


          <Route path="/dashboard/enquirys/contact" element={<ContactEnquirys />} />
          <Route path="/dashboard/enquirys/newsletters" element={<Newsletters />} />

          <Route path="/dashboard/parentcategorys/add" element={<Addparentcategorys />} />
          <Route path="/dashboard/parentcategorys/view" element={<Viewparentcategorys />} />

        </Route>


      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
