import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhone, FaEnvelope } from 'react-icons/fa'

const Agents = () => {
  const agents = [
    {
      name: "Mike Bochs",
      image: "/images/team-1.jpg",
      properties: "10 Properties",
      phone: "+1 234 567 8900",
      email: "mike@oakberry.com",
      social: [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn]
    },
    {
      name: "John Doe",
      image: "/images/team-2.jpg",
      properties: "15 Properties",
      phone: "+1 234 567 8901",
      email: "john@oakberry.com",
      social: [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn]
    },
    {
      name: "Jessica Moore",
      image: "/images/team-3.jpg",
      properties: "8 Properties",
      phone: "+1 234 567 8902",
      email: "jessica@oakberry.com",
      social: [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn]
    },
    {
      name: "Sarah Geronimo",
      image: "/images/team-4.jpg",
      properties: "12 Properties",
      phone: "+1 234 567 8903",
      email: "sarah@oakberry.com",
      social: [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn]
    }
  ]

  return (
    <section className="agents-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Meet Our Agents</span>
          <h2 className="section-title">Our Professional Team</h2>
        </div>
        
        <div className="agents-grid">
          {agents.map((agent, index) => (
            <div key={index} className="agent-card">
              <div className="agent-image">
                <img src={agent.image} alt={agent.name} />
                <div className="agent-social">
                  {agent.social.map((SocialIcon, i) => (
                    <a key={i} href="#" className="social-link">
                      <SocialIcon />
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="agent-info">
                <h3 className="agent-name">{agent.name}</h3>
                <p className="agent-properties">{agent.properties}</p>
                
                <div className="agent-contact">
                  <div className="contact-item">
                    <FaPhone />
                    <span>{agent.phone}</span>
                  </div>
                  <div className="contact-item">
                    <FaEnvelope />
                    <span>{agent.email}</span>
                  </div>
                </div>
                
                <button className="contact-agent-btn">Contact Agent</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Agents
