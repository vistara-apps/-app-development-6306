import React, { useState, useEffect } from 'react'
import { Calendar, UtensilsCrossed, Heart, MessageCircle, Plus, Clock } from 'lucide-react'
import Card from './Card'

const Dashboard = ({ user }) => {
  const [quickStats, setQuickStats] = useState({
    upcomingEvents: 3,
    thisWeekMeals: 5,
    mindfulnessStreak: 7,
    communityPosts: 12
  })

  const upcomingEvents = [
    { id: 1, title: "Emma's Soccer Practice", time: "Today, 4:00 PM", type: "sports" },
    { id: 2, title: "Parent-Teacher Conference", time: "Tomorrow, 10:00 AM", type: "school" },
    { id: 3, title: "Pediatrician Appointment", time: "Friday, 2:30 PM", type: "medical" }
  ]

  const todaysMeals = [
    { id: 1, meal: "Breakfast", dish: "Overnight Oats with Berries", time: "8:00 AM" },
    { id: 2, meal: "Lunch", dish: "Grilled Chicken Salad", time: "12:30 PM" },
    { id: 3, meal: "Dinner", dish: "Spaghetti with Marinara", time: "6:30 PM" }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-textPrimary">
            Good morning, {user.firstName}! 
          </h1>
          <p className="text-textSecondary mt-2">
            Here's what's happening with your family today
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary/10">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-primary" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{quickStats.upcomingEvents}</p>
              <p className="text-sm text-textSecondary">Events This Week</p>
            </div>
          </div>
        </Card>

        <Card className="bg-accent/10">
          <div className="flex items-center space-x-3">
            <UtensilsCrossed className="w-8 h-8 text-accent" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{quickStats.thisWeekMeals}</p>
              <p className="text-sm text-textSecondary">Meals Planned</p>
            </div>
          </div>
        </Card>

        <Card className="bg-red-100">
          <div className="flex items-center space-x-3">
            <Heart className="w-8 h-8 text-red-500" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{quickStats.mindfulnessStreak}</p>
              <p className="text-sm text-textSecondary">Day Streak</p>
            </div>
          </div>
        </Card>

        <Card className="bg-purple-100">
          <div className="flex items-center space-x-3">
            <MessageCircle className="w-8 h-8 text-purple-500" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{quickStats.communityPosts}</p>
              <p className="text-sm text-textSecondary">New Posts</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Today's Schedule</h2>
            <button className="text-primary hover:text-primary/80 text-sm">View All</button>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="font-medium text-textPrimary">{event.title}</p>
                  <p className="text-sm text-textSecondary flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's Meals */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-textPrimary">Today's Meals</h2>
            <button className="text-primary hover:text-primary/80 text-sm">Edit Menu</button>
          </div>
          <div className="space-y-3">
            {todaysMeals.map((meal) => (
              <div key={meal.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                <UtensilsCrossed className="w-5 h-5 text-accent" />
                <div className="flex-1">
                  <p className="font-medium text-textPrimary">{meal.meal}</p>
                  <p className="text-sm text-textSecondary">{meal.dish}</p>
                </div>
                <span className="text-xs text-textSecondary">{meal.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center space-y-2 p-4 bg-primary/10 rounded-md hover:bg-primary/20 transition-colors">
            <Calendar className="w-6 h-6 text-primary" />
            <span className="text-sm font-medium">Add Event</span>
          </button>
          <button className="flex flex-col items-center space-y-2 p-4 bg-accent/10 rounded-md hover:bg-accent/20 transition-colors">
            <UtensilsCrossed className="w-6 h-6 text-accent" />
            <span className="text-sm font-medium">Plan Meals</span>
          </button>
          <button className="flex flex-col items-center space-y-2 p-4 bg-red-100 rounded-md hover:bg-red-200 transition-colors">
            <Heart className="w-6 h-6 text-red-500" />
            <span className="text-sm font-medium">Mindfulness</span>
          </button>
          <button className="flex flex-col items-center space-y-2 p-4 bg-purple-100 rounded-md hover:bg-purple-200 transition-colors">
            <MessageCircle className="w-6 h-6 text-purple-500" />
            <span className="text-sm font-medium">Community</span>
          </button>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard