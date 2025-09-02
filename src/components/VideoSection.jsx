import React from 'react'
import { FaPlay } from 'react-icons/fa'

const VideoSection = () => {
  return (
    <section className="video-section">
      <div className="container">
        <div className="video-container">
          <div className="video-content">
            <div className="video-info">
              <h3>Modern House Video</h3>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
              <a href="https://vimeo.com/115041822" className="play-button">
                <FaPlay />
                <span>Watch Video</span>
              </a>
            </div>
            <div className="video-thumbnail">
              <img src="/images/bg_1.jpg" alt="Video Thumbnail" />
              <div className="video-overlay">
                <button className="play-btn">
                  <FaPlay />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
