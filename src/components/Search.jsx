import React, { useState } from 'react'
import { FaSearch, FaHome, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa'

const Search = () => {
  const [activeTab, setActiveTab] = useState('buy')

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-container">
          <div className="search-tabs">
            <button
              className={activeTab === 'buy' ? 'active' : ''}
              onClick={() => setActiveTab('buy')}
            >
              Buy Properties
            </button>
            <button
              className={activeTab === 'rent' ? 'active' : ''}
              onClick={() => setActiveTab('rent')}
            >
              Rent Properties
            </button>
          </div>

          <div className="search-form-container">
            <form className="search-form">
              <div className="form-group">
                <label>Enter Keyword</label>
                <div className="input-with-icon">
                  <FaSearch />
                  <input type="text" placeholder="Enter Keyword" />
                </div>
              </div>

              <div className="form-group">
                <label>Property Type</label>
                <div className="input-with-icon">
                  <FaHome />
                  <select>
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Land</option>
                    <option>Industrial</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Location</label>
                <div className="input-with-icon">
                  <FaMapMarkerAlt />
                  <input type="text" placeholder="Search Location" />
                </div>
              </div>

              <div className="form-group">
                <label>Price Limit</label>
                <div className="input-with-icon">
                  <FaDollarSign />
                  <select>
                    <option>$100,000</option>
                    <option>$200,000</option>
                    <option>$300,000</option>
                    <option>$500,000</option>
                    <option>$1,000,000</option>
                  </select>
                </div>
              </div>

              <div className="form-group search-btn-group">
                <button type="submit" className="btn-search">Search Properties</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Search
