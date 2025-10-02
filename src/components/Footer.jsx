import React from 'react'

export default function Footer(){
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <h4>IELTS ProPrep</h4>
          <p>123 Learning Lane, Bangalore<br/>Email: info@ieltsproprep.example<br/>Phone: +91 98765 43210</p>
        </div>
        <div>
          <h5>Quick Links</h5>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} IELTS ProPrep. All rights reserved.</div>
    </footer>
  )
}
