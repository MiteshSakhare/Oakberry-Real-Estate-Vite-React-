import React, { useState, useEffect } from 'react'
import { FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const galleryItems = [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryItems.length)
    }, 4000)
    
    return () => clearInterval(interval)
  }, [galleryItems.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryItems.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
  }

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Gallery</span>
          <h2 className="section-title">Property Gallery</h2>
        </div>
        
        <div className="gallery-carousel">
          <div className="gallery-slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {galleryItems.map((item, index) => (
              <div key={index} className="gallery-slide">
                <img src={item} alt={`Gallery ${index + 1}`} />
                <div className="gallery-overlay">
                  <button className="gallery-link">
                    <FaSearch />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="gallery-nav prev" onClick={prevSlide}>
            <FaChevronLeft />
          </button>
          <button className="gallery-nav next" onClick={nextSlide}>
            <FaChevronRight />
          </button>
        </div>
        
        <div className="gallery-dots">
          {galleryItems.map((_, index) => (
            <button 
              key={index} 
              className={`gallery-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
