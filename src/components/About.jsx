import React from 'react'

const About = () => {
  const stats = [
    { number: "50", label: "Years of Experience" },
    { number: "210K+", label: "Total Properties" },
    { number: "450", label: "Qualified Realtors" },
    { number: "100", label: "Total Branches" }
  ]

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-subtitle">About Us</span>
              <h2 className="section-title">Oakberry Real Estate Company</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
              
              <div className="stats-container">
                <div className="stats-grid">
                  {stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                      <span className="stat-number">{stat.number}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="about-features">
                <div className="feature-item">
                  <h4>Professional Service</h4>
                  <p>Expert guidance throughout your property journey</p>
                </div>
                <div className="feature-item">
                  <h4>Best Properties</h4>
                  <p>Curated selection of premium real estate</p>
                </div>
              </div>
            </div>
            
            <div className="about-image-container">
              <div className="main-image">
                <img src="/images/about.jpg" alt="About Oakberry" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
