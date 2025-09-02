import React, { useState } from 'react'
import { FaTimes, FaEye, FaEyeSlash, FaUser, FaLock } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginModal = ({ isOpen, onClose, onSwitchToSignup }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { login } = useAuth()
  const navigate = useNavigate() // Add useNavigate hook

  if (!isOpen) return null

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      // Simulate API call - replace with real API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simulate successful login response
      const mockUserData = {
        id: '123',
        name: 'John Doe',
        email: formData.email,
        role: 'user'
      }
      
      const mockToken = 'mock-jwt-token-' + Date.now()
      
      // Actually log in the user using context
      login(mockUserData, mockToken)
      
      // Reset form and close modal
      setFormData({ email: '', password: '' })
      setErrors({})
      onClose()
      
      // Redirect to home page after successful login
      navigate('/', { replace: true })
      
    } catch (error) {
      console.error('Login failed:', error)
      setErrors({ submit: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setFormData({ email: '', password: '' })
    setErrors({})
    setShowPassword(false)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <h2>Welcome Back</h2>
            <p>Sign in to your account to continue</p>
          </div>
          <button className="modal-close" onClick={handleClose}>
            <FaTimes />
          </button>
        </div>
        
        <form className="modal-form" onSubmit={handleSubmit}>
          {errors.submit && (
            <div className="error-message">
              {errors.submit}
            </div>
          )}
          
          <div className="input-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({...formData, email: e.target.value})
                  if (errors.email) setErrors({...errors, email: ''})
                }}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => {
                  setFormData({...formData, password: e.target.value})
                  if (errors.password) setErrors({...errors, password: ''})
                }}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              <button 
                type="button" 
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>
          
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>
          
          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? <div className="spinner"></div> : 'Sign In'}
          </button>
        </form>
        
        <div className="modal-footer">
          <p>Don't have an account? 
            <button onClick={onSwitchToSignup} className="link-btn">Sign up here</button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginModal
