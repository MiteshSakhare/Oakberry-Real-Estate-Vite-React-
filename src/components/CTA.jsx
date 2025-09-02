import React from 'react'
import { Link } from 'react-router-dom'

const CTA = () => {
  return (
    <section className="cta-section cta-spacing">
      <div className="overlay"></div>
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <h1>Find Best Place For Living</h1>
            <p>Find Best Place For Leaving</p>
          </div>
          <div className="cta-button">
            <Link to="/contact#contact" className="btn">Get in touch</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
