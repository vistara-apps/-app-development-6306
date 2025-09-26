import React, { useState } from 'react'
import { Play, Pause, RotateCcw, Clock, Heart, Brain, Smile, Star } from 'lucide-react'
import Card from './Card'

const MindfulnessHub = ({ user }) => {
  const [currentSession, setCurrentSession] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [streak, setStreak] = useState(7)

  const sessions = [
    {
      id: 1,
      title: "Morning Energy Boost",
      description: "Start your day with confidence and clarity",
      duration: "3 minutes",
      type: "energy",
      icon: Smile,
      color: "bg-yellow-500",
      tags: ["morning", "energy", "confidence"]
    },
    {
      id: 2,
      title: "Stress Relief Break",
      description: "Quick stress relief for busy moments",
      duration: "2 minutes",
      type: "stress",
      icon: Heart,
      color: "bg-red-500",
      tags: ["stress", "quick", "relief"]
    },
    {
      id: 3,
      title: "Focus Enhancement",
      description: "Improve concentration and mental clarity",
      duration: "5 minutes",
      type: "focus",
      icon: Brain,
      color: "bg-blue-500",
      tags: ["focus", "clarity", "productivity"]
    },
    {
      id: 4,
      title: "Bedtime Wind Down",
      description: "Peaceful transition to sleep",
      duration: "4 minutes",
      type: "sleep",
      icon: Heart,
      color: "bg-purple-500",
      tags: ["sleep", "relaxation", "evening"]
    },
    {
      id: 5,
      title: "Patience Practice",
      description: "Cultivate patience during challenging moments",
      duration: "3 minutes",
      type: "patience",
      icon: Star,
      color: "bg-green-500",
      tags: ["patience", "parenting", "emotional regulation"]
    },
    {
      id: 6,
      title: "Self-Compassion",
      description: "Be kind to yourself with loving kindness",
      duration: "4 minutes",
      type: "compassion",
      icon: Heart,
      color: "bg-pink-500",
      tags: ["self-care", "compassion", "kindness"]
    }
  ]

  const recentSessions = [
    { date: "Today", session: "Morning Energy Boost", duration: "3 min" },
    { date: "Yesterday", session: "Stress Relief Break", duration: "2 min" },
    { date: "2 days ago", session: "Focus Enhancement", duration: "5 min" }
  ]

  const achievements = [
    { title: "7-Day Streak", description: "Consistent daily practice", icon: "🔥", earned: true },
    { title: "Early Bird", description: "5 morning sessions", icon: "🌅", earned: true },
    { title: "Stress Warrior", description: "10 stress relief sessions", icon: "⚔️", earned: false },
    { title: "Focus Master", description: "Complete 20 focus sessions", icon: "🎯", earned: false }
  ]

  const startSession = (session) => {
    setCurrentSession(session)
    setIsPlaying(true)
    setProgress(0)
    
    // Simulate session progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsPlaying(false)
          setCurrentSession(null)
          return 100
        }
        return prev + 1
      })
    }, 100) // Simulate faster for demo
  }

  const pauseSession = () => {
    setIsPlaying(false)
  }

  const resumeSession = () => {
    setIsPlaying(true)
  }

  const resetSession = () => {
    setProgress(0)
    setIsPlaying(false)
  }

  const endSession = () => {
    setCurrentSession(null)
    setIsPlaying(false)
    setProgress(0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-textPrimary">Mindfulness Hub</h1>
          <p className="text-textSecondary mt-2">Take a moment for yourself with guided exercises</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <div className="flex items-center space-x-2 bg-red-100 px-3 py-2 rounded-md">
            <span className="text-2xl">🔥</span>
            <div>
              <p className="text-sm font-medium text-textPrimary">{streak} Day Streak</p>
              <p className="text-xs text-textSecondary">Keep it up!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Session Player */}
      {currentSession && (
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-textPrimary mb-2">{currentSession.title}</h3>
            <p className="text-textSecondary mb-6">{currentSession.description}</p>
            
            {/* Progress Circle */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  className="text-gray-200"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                  className="text-primary transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-textPrimary">{Math.round(progress)}%</span>
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={resetSession}
                className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              
              <button
                onClick={isPlaying ? pauseSession : resumeSession}
                className="p-4 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              
              <button
                onClick={endSession}
                className="px-4 py-2 bg-gray-100 text-textPrimary rounded-md hover:bg-gray-200 transition-colors"
              >
                End Session
              </button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Session Library */}
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Guided Sessions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {sessions.map((session) => {
                const Icon = session.icon
                return (
                  <div
                    key={session.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-primary/30 transition-colors cursor-pointer"
                    onClick={() => !currentSession && startSession(session)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`${session.color} p-2 rounded-md`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-textPrimary">{session.title}</h3>
                        <p className="text-sm text-textSecondary mt-1">{session.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="flex items-center space-x-1 text-xs text-textSecondary">
                            <Clock className="w-3 h-3" />
                            <span>{session.duration}</span>
                          </span>
                          <div className="flex space-x-1">
                            {session.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-gray-100 text-xs text-textSecondary rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Stats & Achievements */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Sessions</h3>
            <div className="space-y-3">
              {recentSessions.map((session, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-textPrimary">{session.session}</p>
                    <p className="text-xs text-textSecondary">{session.date}</p>
                  </div>
                  <span className="text-xs text-textSecondary">{session.duration}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Achievements */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-md ${
                    achievement.earned ? 'bg-accent/10' : 'bg-gray-50'
                  }`}
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${
                      achievement.earned ? 'text-textPrimary' : 'text-textSecondary'
                    }`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-textSecondary">{achievement.description}</p>
                  </div>
                  {achievement.earned && (
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">This Week</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-textSecondary">Sessions completed</span>
                <span className="font-medium text-textPrimary">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Total minutes</span>
                <span className="font-medium text-textPrimary">38 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Favorite type</span>
                <span className="font-medium text-textPrimary">Stress Relief</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default MindfulnessHub