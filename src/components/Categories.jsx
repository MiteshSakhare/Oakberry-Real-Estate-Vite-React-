import React from 'react'
import { FaBuilding, FaHome, FaIndustry, FaLandmark } from 'react-icons/fa'

const Categories = () => {
  const categories = [
    { icon: <FaLandmark />, title: "Land", count: "200 Properties" },
    { icon: <FaHome />, title: "Residential", count: "100 Properties" },
    { icon: <FaBuilding />, title: "Commercial", count: "120 Properties" },
    { icon: <FaIndustry />, title: "Industrial", count: "300 Properties" }
  ]

  const locations = [
    { name: "New York", count: "200 Properties" },
    { name: "London", count: "100 Properties" },
    { name: "Chicago", count: "120 Properties" },
    { name: "Illinois", count: "300 Properties" },
    { name: "California", count: "100 Properties" },
    { name: "Tennessee", count: "200 Properties" },
    { name: "Texas", count: "200 Properties" },
    { name: "North Carolina", count: "200 Properties" },
    { name: "Florida", count: "422 Properties" },
    { name: "Charlotte", count: "200 Properties" },
    { name: "Orlando", count: "200 Properties" },
    { name: "Atlanta", count: "200 Properties" }
  ]

  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Oakberry Categories</span>
          <h2 className="section-title">Explore Our Categories & Places</h2>
        </div>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <p className="category-count">{category.count}</p>
            </div>
          ))}
        </div>
        
        <div className="locations-section">
          <div className="section-header">
            <h3>Popular Locations</h3>
          </div>
          <div className="locations-grid">
            {locations.map((location, index) => (
              <div key={index} className="location-item">
                <a href="#">
                  {location.name}
                  <span>{location.count}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Categories
