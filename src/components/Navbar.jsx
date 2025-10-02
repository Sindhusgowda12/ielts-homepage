import React from 'react'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container nav-content">
        <div className="logo">IELTS ProPrep</div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="cta">
          <button className="btn">Apply Now</button>
        </div>
      </div>
    </header>
  )
}
