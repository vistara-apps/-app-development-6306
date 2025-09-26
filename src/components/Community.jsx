import React, { useState } from 'react'
import { Plus, MessageCircle, Heart, Share, Search, Filter, Trending } from 'lucide-react'
import Card from './Card'

const Community = ({ user }) => {
  const [showNewPost, setShowNewPost] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    tags: []
  })

  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Jennifer M.",
      title: "Meal prep tips for busy weekdays?",
      content: "I'm struggling to find time to meal prep during the week. Does anyone have quick strategies that work with a toddler and school-age kid?",
      timestamp: "2 hours ago",
      likes: 8,
      comments: 12,
      tags: ["meal-prep", "time-management", "working-mom"],
      isLiked: false
    },
    {
      id: 2,
      author: "Sarah K.",
      title: "Bedtime routine success story!",
      content: "Finally got my 3-year-old on a consistent bedtime routine. Here's what worked for us after months of trial and error...",
      timestamp: "5 hours ago",
      likes: 23,
      comments: 8,
      tags: ["bedtime", "toddler", "routine", "success"],
      isLiked: true
    },
    {
      id: 3,
      author: "Maria L.",
      title: "Managing work guilt as a mom",
      content: "Does anyone else struggle with feeling guilty about working full-time? Looking for ways to balance career ambitions with mom guilt.",
      timestamp: "1 day ago",
      likes: 31,
      comments: 24,
      tags: ["work-life-balance", "guilt", "career", "mental-health"],
      isLiked: false
    },
    {
      id: 4,
      author: "Ashley R.",
      title: "Screen time limits - what works for you?",
      content: "My 6-year-old is constantly asking for more screen time. What are your strategies for setting and maintaining limits?",
      timestamp: "1 day ago",
      likes: 15,
      comments: 18,
      tags: ["screen-time", "parenting", "limits", "technology"],
      isLiked: true
    },
    {
      id: 5,
      author: "Dr. Emily Chen (Expert)",
      title: "Q&A: Healthy sleep habits for children",
      content: "Pediatric sleep specialist here! Happy to answer questions about establishing healthy sleep routines for kids of all ages.",
      timestamp: "2 days ago",
      likes: 67,
      comments: 43,
      tags: ["expert-qa", "sleep", "children", "health"],
      isLiked: false,
      isExpert: true
    }
  ])

  const categories = [
    { id: 'all', label: 'All Posts', count: posts.length },
    { id: 'meal-prep', label: 'Meal Planning', count: 12 },
    { id: 'parenting', label: 'Parenting Tips', count: 28 },
    { id: 'work-life-balance', label: 'Work-Life Balance', count: 15 },
    { id: 'expert-qa', label: 'Expert Q&A', count: 5 }
  ]

  const trendingTopics = [
    { tag: 'back-to-school', count: 24 },
    { tag: 'meal-prep', count: 18 },
    { tag: 'bedtime-routine', count: 16 },
    { tag: 'work-from-home', count: 12 }
  ]

  const toggleLike = (postId) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    )
  }

  const addPost = () => {
    if (!newPost.title || !newPost.content) return

    const post = {
      id: Date.now(),
      author: `${user.firstName} ${user.lastName?.charAt(0)}.`,
      title: newPost.title,
      content: newPost.content,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      tags: newPost.tags,
      isLiked: false
    }

    setPosts(prev => [post, ...prev])
    setNewPost({ title: '', content: '', tags: [] })
    setShowNewPost(false)
  }

  const filteredPosts = posts.filter(post => {
    const matchesFilter = activeFilter === 'all' || post.tags.includes(activeFilter)
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-textPrimary">Community</h1>
          <p className="text-textSecondary mt-2">Connect with other moms and share experiences</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button 
            onClick={() => setShowNewPost(true)}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Post</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-textSecondary absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-3 py-2 rounded-md text-sm whitespace-nowrap transition-colors ${
                  activeFilter === category.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-4">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-modal transition-shadow">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold">
                    {post.author.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-textPrimary">{post.author}</h3>
                    {post.isExpert && (
                      <span className="bg-accent text-white text-xs px-2 py-1 rounded">Expert</span>
                    )}
                    <span className="text-textSecondary text-sm">{post.timestamp}</span>
                  </div>
                  
                  <h2 className="text-lg font-semibold text-textPrimary mb-2">{post.title}</h2>
                  <p className="text-textSecondary mb-3">{post.content}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-textSecondary px-2 py-1 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center space-x-1 transition-colors ${
                        post.isLiked ? 'text-red-500' : 'text-textSecondary hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-textSecondary hover:text-primary transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-textSecondary hover:text-primary transition-colors">
                      <Share className="w-4 h-4" />
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Trending Topics */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center space-x-2">
              <Trending className="w-5 h-5" />
              <span>Trending Topics</span>
            </h3>
            <div className="space-y-3">
              {trendingTopics.map((topic) => (
                <div key={topic.tag} className="flex items-center justify-between">
                  <span className="text-textPrimary">#{topic.tag}</span>
                  <span className="text-textSecondary text-sm">{topic.count} posts</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Community Guidelines */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Community Guidelines</h3>
            <div className="space-y-2 text-sm text-textSecondary">
              <p>• Be respectful and supportive</p>
              <p>• No judgment or mom-shaming</p>
              <p>• Share experiences, not medical advice</p>
              <p>• Use appropriate tags for discoverability</p>
              <p>• Report inappropriate content</p>
            </div>
          </Card>

          {/* Expert Q&A Schedule */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Upcoming Expert Q&As</h3>
            <div className="space-y-3">
              <div className="border-l-4 border-accent pl-3">
                <p className="font-medium text-textPrimary">Child Nutrition</p>
                <p className="text-sm text-textSecondary">with Dr. Sarah Martinez</p>
                <p className="text-xs text-textSecondary">Tomorrow, 3:00 PM</p>
              </div>
              <div className="border-l-4 border-primary pl-3">
                <p className="font-medium text-textPrimary">Sleep Training</p>
                <p className="text-sm text-textSecondary">with Dr. Michael Chen</p>
                <p className="text-xs text-textSecondary">Friday, 7:00 PM</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Post</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Post Title
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Content
                  </label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="6"
                    placeholder="Share your thoughts, experiences, or questions..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-1">
                    Tags (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Add tags separated by commas (e.g., parenting, meal-prep)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    onChange={(e) => {
                      const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                      setNewPost(prev => ({ ...prev, tags }))
                    }}
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={addPost}
                  className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Post
                </button>
                <button
                  onClick={() => setShowNewPost(false)}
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

export default Community