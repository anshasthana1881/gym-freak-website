'use client'

import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="navbar">
      <div className="logo-area">
        <div className="logo-text">GYM FREAK</div>
      </div>

      <nav className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact Us</a>
      </nav>

      <div className="right-side">
        <div className="hamburger" onClick={toggleMenu}>
          <span></span><span></span><span></span>
        </div>
        <a href="#register" className="btn-register">Register</a>
      </div>
    </header>
  )
}


