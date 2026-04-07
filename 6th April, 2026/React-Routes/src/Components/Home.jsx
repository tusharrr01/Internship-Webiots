import React from 'react'
import { BrowserRouter,Link, Route, Routes } from 'react-router-dom'
import AboutUs from './About'
import Contact from './Contact'
import './Home.css'
function Home() {
  return (
    <div className='home'>
      <BrowserRouter>
      <nav>
        <div className="logo">
          <h1>Home !!</h1>
        </div>
        <div className="links">
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
      </nav>
        <Routes>
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Home
