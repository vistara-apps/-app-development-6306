import React, { useState } from 'react'
import { User, Mail, Lock } from 'lucide-react'

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Mock authentication - in real app, this would call an API
    const userData = {
      userId: Date.now(),
      email: formData.email,
      firstName: formData.firstName || 'Sarah',
      lastName: formData.lastName || 'Johnson',
      subscriptionTier: 'Free',
      familyMembers: []
    }
    
    onLogin(userData)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-2">MomOS</h1>
          <p className="text-textSecondary">Your All-in-One Command Center for Modern Mom Life</p>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary text-center">
              {isLogin ? 'Welcome Back!' : 'Join MomOS'}
            </h2>
            <p className="text-textSecondary text-center mt-2">
              {isLogin ? 'Sign in to your account' : 'Create your account to get started'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required={!isLogin}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="mom@example.com"
                  required
                />
                <Mail className="w-5 h-5 text-textSecondary absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                  required
                />
                <Lock className="w-5 h-5 text-textSecondary absolute left-3 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors font-medium"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-primary/80 text-sm"
            >
              {isLogin 
                ? "Don't have an account? Sign up" 
                : "Already have an account? Sign in"
              }
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 p-4 bg-accent/10 rounded-md">
              <p className="text-sm text-textSecondary text-center">
                <strong>Demo Mode:</strong> Use any email and password to sign in
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthScreen