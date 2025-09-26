import React, { useState } from 'react'
import { Plus, Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import Card from './Card'

const FamilyScheduling = ({ user }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('month') // month, week, day
  const [showAddEvent, setShowAddEvent] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    startTime: '',
    endTime: '',
    location: '',
    attendees: [],
    notes: ''
  })

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Emma's Soccer Practice",
      startTime: "2024-01-15T16:00",
      endTime: "2024-01-15T17:30",
      location: "Community Sports Center",
      attendees: ["Emma"],
      type: "sports",
      color: "bg-green-500"
    },
    {
      id: 2,
      title: "Parent-Teacher Conference",
      startTime: "2024-01-16T10:00",
      endTime: "2024-01-16T10:30",
      location: "Lincoln Elementary",
      attendees: ["Sarah", "Mike"],
      type: "school",
      color: "bg-blue-500"
    },
    {
      id: 3,
      title: "Pediatrician Appointment",
      startTime: "2024-01-18T14:30",
      endTime: "2024-01-18T15:30",
      location: "Children's Health Center",
      attendees: ["Sarah", "Emma"],
      type: "medical",
      color: "bg-red-500"
    },
    {
      id: 4,
      title: "Family Movie Night",
      startTime: "2024-01-19T19:00",
      endTime: "2024-01-19T21:00",
      location: "Home",
      attendees: ["Everyone"],
      type: "family",
      color: "bg-purple-500"
    }
  ])

  const familyMembers = [
    { id: 1, name: "Sarah (Me)", color: "bg-primary" },
    { id: 2, name: "Mike", color: "bg-accent" },
    { id: 3, name: "Emma", color: "bg-green-500" },
    { id: 4, name: "Liam", color: "bg-orange-500" }
  ]

  const addEvent = () => {
    if (!newEvent.title || !newEvent.startTime) return
    
    const event = {
      id: Date.now(),
      ...newEvent,
      color: "bg-primary"
    }
    
    setEvents(prev => [...prev, event])
    setNewEvent({
      title: '',
      startTime: '',
      endTime: '',
      location: '',
      attendees: [],
      notes: ''
    })
    setShowAddEvent(false)
  }

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return events.filter(event => 
      event.startTime.startsWith(dateStr)
    )
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-textPrimary">Family Calendar</h1>
          <p className="text-textSecondary mt-2">Manage your family's schedule in one place</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button 
            onClick={() => setShowAddEvent(true)}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Calendar Navigation */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-textPrimary">{monthName}</h2>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex space-x-2">
            {['month', 'week', 'day'].map((viewType) => (
              <button
                key={viewType}
                onClick={() => setView(viewType)}
                className={`px-3 py-1 rounded-md text-sm capitalize transition-colors ${
                  view === viewType
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:bg-gray-100'
                }`}
              >
                {viewType}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-textSecondary">
              {day}
            </div>
          ))}
          
          {/* Calendar days */}
          {days.map((day, index) => {
            if (!day) {
              return <div key={index} className="p-2 h-24"></div>
            }
            
            const dayEvents = getEventsForDate(day)
            const isToday = day.toDateString() === new Date().toDateString()
            
            return (
              <div
                key={index}
                className={`p-2 h-24 border border-gray-200 ${
                  isToday ? 'bg-primary/10' : 'hover:bg-gray-50'
                } transition-colors cursor-pointer`}
              >
                <div className={`text-sm ${isToday ? 'font-bold text-primary' : 'text-textPrimary'}`}>
                  {day.getDate()}
                </div>
                <div className="space-y-1 mt-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className={`${event.color} text-white text-xs px-1 py-0.5 rounded truncate`}
                    >
                      {event.title}
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-textSecondary">
                      +{dayEvents.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Upcoming Events */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Upcoming Events</h2>
            <div className="space-y-4">
              {events
                .filter(event => new Date(event.startTime) >= new Date())
                .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
                .slice(0, 5)
                .map((event) => (
                  <div key={event.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`w-4 h-4 rounded-full ${event.color}`}></div>
                    <div className="flex-1">
                      <h3 className="font-medium text-textPrimary">{event.title}</h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-textSecondary">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(event.startTime)}</span>
                        </span>
                        {event.location && (
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </span>
                        )}
                        <span className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees.join(', ')}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        </div>

        {/* Family Members */}
        <div>
          <Card>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Family Members</h2>
            <div className="space-y-3">
              {familyMembers.map((member) => (
                <div key={member.id} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${member.color}`}></div>
                  <span className="text-textPrimary">{member.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Add New Event</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Event Title
                  </label>
                  <input
                    type="text"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter event title"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-1">
                      Start Time
                    </label>
                    <input
                      type="datetime-local"
                      value={newEvent.startTime}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, startTime: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-1">
                      End Time
                    </label>
                    <input
                      type="datetime-local"
                      value={newEvent.endTime}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, endTime: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter location"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Notes
                  </label>
                  <textarea
                    value={newEvent.notes}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="3"
                    placeholder="Add any notes..."
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={addEvent}
                  className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Add Event
                </button>
                <button
                  onClick={() => setShowAddEvent(false)}
                  className="flex-1 bg-gray-100 text-textPrimary py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FamilyScheduling