// src/pages/ContactPage.jsx
import React, { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((res) => setTimeout(res, 800))
    alert('Thank you! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    setIsLoading(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="contact-page">
      <section className="contact-hero" data-aos="fade-up">
        <div className="container">
          <div className="contact-hero-content">
            <h1>Get In Touch</h1>
            <p>We’re here to help you find the right property—send a message and the team will respond promptly.</p>
          </div>
        </div>
      </section>

      <section className="contact-info-section" data-aos="fade-up" data-aos-delay="100">
        <div className="container">
          <div className="contact-info-grid">
            <div className="contact-card">
              <div className="contact-icon"><FaPhone /></div>
              <h3>Call Us</h3>
              <p>+2 392 3929 210</p>
              <p>+1 234 456 78910</p>
              <span>Mon–Fri 9AM–6PM</span>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><FaEnvelope /></div>
              <h3>Email Us</h3>
              <p>info@oakberry.com</p>
              <p>support@oakberry.com</p>
              <span>24/7 Support</span>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><FaMapMarkerAlt /></div>
              <h3>Visit Us</h3>
              <p>203 Fake St. Mountain View</p>
              <p>San Francisco, California, USA</p>
              <span>Office Hours: 9AM–6PM</span>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><FaClock /></div>
              <h3>Business Hours</h3>
              <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <span>Sunday: Closed</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-main-section" data-aos="fade-up" data-aos-delay="150">
        <div className="container">
          <div className="contact-main-grid">
            <div className="contact-form-container" data-aos="fade-right">
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
                <h2>Send Us A Message</h2>
                <p>Tell us about your goal and a team member will reach out.</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="buying">Property Buying</option>
                      <option value="selling">Property Selling</option>
                      <option value="renting">Property Rental</option>
                      <option value="investment">Investment Opportunities</option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Customer Support</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    required
                  />
                </div>

                <button type="submit" className="submit-btn" disabled={isLoading}>
                  {isLoading ? <div className="spinner" /> : 'Send Message'}
                </button>
              </form>
            </div>

            <aside className="contact-map-container compact" data-aos="fade-left">
              <div className="map-wrapper">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.4!2d-122.083851!3d37.386052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb24ad2dc5b23%3A0x6b0dedf68c8d2b89!2s203%20Fake%20St%2C%20Mountain%20View%2C%20CA%2094041%2C%20USA!5e0!3m2!1sen!2s!4v1635789456123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '0.75rem' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Map"
                />
              </div>

              <div className="office-info">
                <h3>Get In Touch</h3>
                <div className="office-details">
                  <div className="detail-item">
                    <FaMapMarkerAlt />
                    <div>
                      <h4>Address</h4>
                      <p>203 Fake St. Mountain View<br />San Francisco, California, USA</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaPhone />
                    <div>
                      <h4>Phone</h4>
                      <p>+2 392 3929 210</p>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaEnvelope />
                    <div>
                      <h4>Email</h4>
                      <p>info@oakberry.com</p>
                    </div>
                  </div>
                </div>

                <div className="social-links">
                  <h4>Follow Us</h4>
                  <div className="social-icons">
                    <a href="#" className="social-icon"><FaFacebookF /></a>
                    <a href="#" className="social-icon"><FaTwitter /></a>
                    <a href="#" className="social-icon"><FaInstagram /></a>
                    <a href="#" className="social-icon"><FaLinkedinIn /></a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
