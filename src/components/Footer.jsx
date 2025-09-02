import React from 'react'
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-brand">
            <h2 className="footer-logo">Oakberry <small>Real Estate Agency</small></h2>
            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
            <div className="footer-social">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h3>Company</h3>
              <a href="#">About Us</a>
              <a href="#">Our Services</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
            
            <div className="link-group">
              <h3>Properties</h3>
              <a href="#">Buy Properties</a>
              <a href="#">Rent Properties</a>
              <a href="#">Commercial</a>
              <a href="#">Residential</a>
            </div>
            
            <div className="link-group">
              <h3>Support</h3>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">Live Chat</a>
              <a href="#">Documentation</a>
            </div>
          </div>
          
          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>203 Fake St. Mountain View, San Francisco, California, USA</span>
              </div>
              <div className="contact-item">
                <FaPhone />
                <span>+2 392 3929 210</span>
              </div>
              <div className="contact-item">
                <FaEnvelope />
                <span>info@yourdomain.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
