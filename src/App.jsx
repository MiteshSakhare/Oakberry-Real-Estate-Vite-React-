import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PropertiesPage from './pages/PropertiesPage'
import AgentsPage from './pages/AgentsPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'
import ScrollToTop from './components/ScrollToTop'
import ScrollToAnchor from './components/ScrollToAnchor'

function App() {
  return (
    <div className="app">
      <ScrollToAnchor />
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
