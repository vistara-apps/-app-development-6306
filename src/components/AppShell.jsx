import React from 'react'
import { 
  Home, 
  UtensilsCrossed, 
  Calendar, 
  Heart, 
  MessageCircle, 
  User,
  LogOut
} from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange, user, onLogout }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'meal-planning', label: 'Meal Planning', icon: UtensilsCrossed },
    { id: 'scheduling', label: 'Family Calendar', icon: Calendar },
    { id: 'mindfulness', label: 'Mindfulness', icon: Heart },
    { id: 'community', label: 'Community', icon: MessageCircle },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-primary">MomOS</h1>
            <span className="text-sm text-textSecondary bg-accent/10 px-2 py-1 rounded-md">
              {user?.subscriptionTier || 'Free'}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-textSecondary">Hi, {user?.firstName}!</span>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-textSecondary hover:text-textPrimary transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="hidden md:flex md:w-64 bg-surface shadow-card min-h-screen">
          <div className="flex flex-col w-full p-6">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onViewChange(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                        currentView === item.id
                          ? 'bg-primary text-white'
                          : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 shadow-card">
        <div className="flex">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex-1 flex flex-col items-center py-2 px-1 ${
                  currentView === item.id
                    ? 'text-primary'
                    : 'text-textSecondary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label.split(' ')[0]}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Add bottom padding for mobile navigation */}
      <div className="md:hidden h-16" />
    </div>
  )
}

export default AppShell