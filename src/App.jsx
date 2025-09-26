import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import MealPlanning from './components/MealPlanning'
import FamilyScheduling from './components/FamilyScheduling'
import MindfulnessHub from './components/MindfulnessHub'
import Community from './components/Community'
import AuthScreen from './components/AuthScreen'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('momos-user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('momos-user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('momos-user')
    setCurrentView('dashboard')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-textSecondary">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'meal-planning':
        return <MealPlanning user={user} />
      case 'scheduling':
        return <FamilyScheduling user={user} />
      case 'mindfulness':
        return <MindfulnessHub user={user} />
      case 'community':
        return <Community user={user} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <AppShell 
      currentView={currentView} 
      onViewChange={setCurrentView}
      user={user}
      onLogout={handleLogout}
    >
      {renderView()}
    </AppShell>
  )
}

export default App