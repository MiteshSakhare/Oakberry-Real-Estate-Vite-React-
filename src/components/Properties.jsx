import React from 'react'
import { FaBed, FaBath, FaRulerCombined, FaHeart, FaMapMarkerAlt } from 'react-icons/fa'

const defaultProperties = [
  {
    image: "/images/work-1.jpg",
    price: "$300,000",
    type: "Sale",
    agent: "John Dorf",
    date: "2 weeks ago",
    title: "Sunny Loft Property",
    location: "New York",
    beds: 3,
    baths: 2,
    area: "1,878 sqft"
  },
  {
    image: "/images/work-2.jpg",
    price: "$3,050/mo",
    type: "Rent",
    agent: "John Dorf",
    date: "2 weeks ago",
    title: "Modern Apartment",
    location: "New York",
    beds: 2,
    baths: 1,
    area: "1,200 sqft"
  },
  {
    image: "/images/work-3.jpg",
    price: "$450,000",
    type: "Sale",
    agent: "Jessica Moore",
    date: "3 weeks ago",
    title: "Luxury Villa",
    location: "California",
    beds: 4,
    baths: 3,
    area: "2,500 sqft"
  },
  {
    image: "/images/work-4.jpg",
    price: "$2,500/mo",
    type: "Rent",
    agent: "Sarah Geronimo",
    date: "1 week ago",
    title: "Downtown Loft",
    location: "Chicago",
    beds: 2,
    baths: 2,
    area: "1,100 sqft"
  }
]

const Properties = ({ properties = defaultProperties }) => {
  return (
    <section className="properties-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Properties</span>
          <h2 className="section-title">Featured Properties</h2>
        </div>
        
        <div className="properties-grid">
          {properties.map((property, index) => (
            <div key={index} className="property-card">
              <div className="property-image-container">
                <img src={property.image} alt={property.title} className="property-image" />
                <div className="property-badge">
                  <span className={`badge ${property.type.toLowerCase()}`}>For {property.type}</span>
                </div>
                <button className="property-favorite" aria-label="Add to favorites">
                  <FaHeart />
                </button>
                <div className="property-price">{property.price}</div>
              </div>
              
              <div className="property-content">
                <h3 className="property-title">{property.title}</h3>
                
                <div className="property-location">
                  <FaMapMarkerAlt />
                  <span>{property.location}</span>
                </div>
                
                <div className="property-features">
                  <span className="feature">
                    <FaBed />
                    {property.beds} Beds
                  </span>
                  <span className="feature">
                    <FaBath />
                    {property.baths} Baths
                  </span>
                  <span className="feature">
                    <FaRulerCombined />
                    {property.area}
                  </span>
                </div>
                
                <div className="property-footer">
                  <div className="property-agent">
                    <img src="/images/person_1.jpg" alt={property.agent} />
                    <div>
                      <span className="agent-name">{property.agent}</span>
                      <span className="listing-date">{property.date}</span>
                    </div>
                  </div>
                  <button className="btn-view">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Properties
