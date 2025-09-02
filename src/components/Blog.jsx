import React from 'react'
import { FaUser, FaCalendar, FaComment, FaArrowRight } from 'react-icons/fa'

const Blog = () => {
  const posts = [
    {
      image: "/images/image_1.jpg",
      title: "New Home Sales Picked Up in December",
      author: "Admin",
      date: "Dec. 01, 2020",
      comments: 3,
      excerpt: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
    },
    {
      image: "/images/image_2.jpg",
      title: "New Home Sales Trends for 2023",
      author: "Admin",
      date: "Dec. 05, 2020",
      comments: 5,
      excerpt: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
    },
    {
      image: "/images/image_3.jpg",
      title: "Modern Architecture in Urban Development",
      author: "Admin",
      date: "Dec. 10, 2020",
      comments: 2,
      excerpt: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
    }
  ]

  return (
    <section className="blog-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Blog</span>
          <h2 className="section-title">Latest News & Articles</h2>
        </div>
        
        <div className="blog-grid">
          {posts.map((post, index) => (
            <div key={index} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <div className="blog-date">
                  <span>{post.date.split(' ')[1]}</span>
                  <span>{post.date.split(' ')[0]}</span>
                </div>
              </div>
              
              <div className="blog-content">
                <div className="blog-meta">
                  <span><FaUser /> {post.author}</span>
                  <span><FaComment /> {post.comments}</span>
                </div>
                
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                
                <a href="#" className="read-more">
                  Read More <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
