import React, { useState, useEffect } from 'react'
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  
  const testimonials = [
    {
      text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. This company has exceeded all my expectations with their professional service.",
      name: "Roger Scott",
      role: "Marketing Manager",
      image: "/images/person_1.jpg"
    },
    {
      text: "Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. The team helped me find my dream home with ease and professionalism.",
      name: "John Doe",
      role: "Property Investor",
      image: "/images/person_2.jpg"
    },
    {
      text: "A small river named Duden flows by their place and supplies it with the necessary regelialia. Outstanding service and incredible attention to detail throughout the entire process.",
      name: "Jessica Smith",
      role: "Home Owner",
      image: "/images/person_3.jpg"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index)
  }

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        
        <div className="testimonials-carousel">
          <div className="testimonial-container">
            <button className="testimonial-nav prev" onClick={prevTestimonial}>
              <FaChevronLeft />
            </button>
            
            <div className="testimonial-content">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>
              
              <p className="testimonial-text">
                "{testimonials[currentTestimonial].text}"
              </p>
              
              <div className="testimonial-author">
                <div className="author-image">
                  <img 
                    src={testimonials[currentTestimonial].image} 
                    alt={testimonials[currentTestimonial].name} 
                  />
                </div>
                <div className="author-info">
                  <h4 className="author-name">{testimonials[currentTestimonial].name}</h4>
                  <p className="author-role">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
            
            <button className="testimonial-nav next" onClick={nextTestimonial}>
              <FaChevronRight />
            </button>
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
