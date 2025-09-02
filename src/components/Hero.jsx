import React, { useState, useEffect } from 'react'
import { FaArrowRight } from 'react-icons/fa'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Modern House Make Better Life",
      description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
      image: "/images/bg_3.jpg"
    },
    {
      title: "Your Property Is Our Priority",
      description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
      image: "/images/bg_1.jpg"
    },
    {
      title: "Let Your Home Be Unique & Stylist",
      description: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
      image: "/images/bg_2.jpg"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div 
            key={index} 
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="container">
              <div className="hero-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
                <p><a href="#" className="btn">Learn More <FaArrowRight /></a></p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="hero-pagination">
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={index === currentSlide ? 'active' : ''}
            onClick={() => setCurrentSlide(index)}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default Hero
