import React, { useState } from 'react'
import { Plus, RefreshCw, ShoppingCart, Clock, Users } from 'lucide-react'
import Card from './Card'

const MealPlanning = ({ user }) => {
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [mealPlan, setMealPlan] = useState({
    monday: { breakfast: '', lunch: '', dinner: 'Spaghetti Marinara' },
    tuesday: { breakfast: '', lunch: 'Grilled Chicken Salad', dinner: '' },
    wednesday: { breakfast: 'Overnight Oats', lunch: '', dinner: 'Taco Tuesday' },
    thursday: { breakfast: '', lunch: '', dinner: '' },
    friday: { breakfast: '', lunch: '', dinner: 'Pizza Night' },
    saturday: { breakfast: 'Pancakes', lunch: '', dinner: '' },
    sunday: { breakfast: '', lunch: 'Soup & Sandwich', dinner: 'Roast Chicken' }
  })
  
  const [groceryList, setGroceryList] = useState([
    { id: 1, item: 'Ground beef (2 lbs)', category: 'Meat', checked: false },
    { id: 2, item: 'Whole wheat pasta', category: 'Pantry', checked: true },
    { id: 3, item: 'Fresh spinach', category: 'Produce', checked: false },
    { id: 4, item: 'Greek yogurt', category: 'Dairy', checked: false },
    { id: 5, item: 'Olive oil', category: 'Pantry', checked: true }
  ])

  const [isGenerating, setIsGenerating] = useState(false)
  const [showDietaryPrefs, setShowDietaryPrefs] = useState(false)
  const [dietaryPrefs, setDietaryPrefs] = useState({
    vegetarian: false,
    glutenFree: false,
    dairyFree: false,
    budget: 'medium',
    servings: 4
  })

  const weekDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  const mealTypes = ['breakfast', 'lunch', 'dinner']

  const generateMealPlan = async () => {
    setIsGenerating(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock generated meal plan
    const generatedPlan = {
      monday: { 
        breakfast: 'Greek Yogurt Parfait', 
        lunch: 'Quinoa Buddha Bowl', 
        dinner: 'Baked Salmon with Roasted Vegetables' 
      },
      tuesday: { 
        breakfast: 'Avocado Toast', 
        lunch: 'Mediterranean Wrap', 
        dinner: 'Chicken Stir Fry' 
      },
      wednesday: { 
        breakfast: 'Smoothie Bowl', 
        lunch: 'Lentil Soup', 
        dinner: 'Turkey Meatballs with Pasta' 
      },
      thursday: { 
        breakfast: 'Overnight Oats', 
        lunch: 'Caprese Salad', 
        dinner: 'Vegetable Curry with Rice' 
      },
      friday: { 
        breakfast: 'Scrambled Eggs with Spinach', 
        lunch: 'Chicken Caesar Salad', 
        dinner: 'Homemade Pizza' 
      },
      saturday: { 
        breakfast: 'Pancakes with Berries', 
        lunch: 'Grilled Cheese & Tomato Soup', 
        dinner: 'BBQ Chicken with Sweet Potato' 
      },
      sunday: { 
        breakfast: 'French Toast', 
        lunch: 'Asian Noodle Salad', 
        dinner: 'Roast Beef with Yorkshire Pudding' 
      }
    }
    
    setMealPlan(generatedPlan)
    
    // Generate corresponding grocery list
    const newGroceryList = [
      { id: Date.now() + 1, item: 'Greek yogurt (32oz)', category: 'Dairy', checked: false },
      { id: Date.now() + 2, item: 'Salmon fillets (2 lbs)', category: 'Meat', checked: false },
      { id: Date.now() + 3, item: 'Mixed vegetables', category: 'Produce', checked: false },
      { id: Date.now() + 4, item: 'Quinoa (1 lb)', category: 'Pantry', checked: false },
      { id: Date.now() + 5, item: 'Avocados (4 count)', category: 'Produce', checked: false },
      { id: Date.now() + 6, item: 'Chicken breast (3 lbs)', category: 'Meat', checked: false },
      { id: Date.now() + 7, item: 'Whole grain bread', category: 'Bakery', checked: false },
      { id: Date.now() + 8, item: 'Fresh berries', category: 'Produce', checked: false }
    ]
    
    setGroceryList(newGroceryList)
    setIsGenerating(false)
  }

  const toggleGroceryItem = (id) => {
    setGroceryList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const updateMeal = (day, mealType, value) => {
    setMealPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: value
      }
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-textPrimary">Meal Planning</h1>
          <p className="text-textSecondary mt-2">Plan your family's meals and generate grocery lists</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button 
            onClick={() => setShowDietaryPrefs(!showDietaryPrefs)}
            className="bg-gray-100 text-textPrimary px-4 py-2 rounded-md hover:bg-gray-200 transition-colors flex items-center space-x-2"
          >
            <Users className="w-4 h-4" />
            <span>Preferences</span>
          </button>
          <button 
            onClick={generateMealPlan}
            disabled={isGenerating}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating...' : 'Generate Plan'}</span>
          </button>
        </div>
      </div>

      {/* Dietary Preferences Panel */}
      {showDietaryPrefs && (
        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Dietary Preferences</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-textPrimary mb-3">Dietary Restrictions</h4>
              <div className="space-y-2">
                {[
                  { key: 'vegetarian', label: 'Vegetarian' },
                  { key: 'glutenFree', label: 'Gluten-Free' },
                  { key: 'dairyFree', label: 'Dairy-Free' }
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={dietaryPrefs[key]}
                      onChange={(e) => setDietaryPrefs(prev => ({ ...prev, [key]: e.target.checked }))}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-textSecondary">{label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-textPrimary mb-3">Family Size & Budget</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-textSecondary mb-1">Serving Size</label>
                  <select 
                    value={dietaryPrefs.servings}
                    onChange={(e) => setDietaryPrefs(prev => ({ ...prev, servings: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value={2}>2 people</option>
                    <option value={3}>3 people</option>
                    <option value={4}>4 people</option>
                    <option value={5}>5 people</option>
                    <option value={6}>6+ people</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-textSecondary mb-1">Budget</label>
                  <select 
                    value={dietaryPrefs.budget}
                    onChange={(e) => setDietaryPrefs(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="low">Budget-Friendly</option>
                    <option value="medium">Moderate</option>
                    <option value="high">Premium</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly Meal Plan */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-textPrimary">This Week's Meal Plan</h2>
              <div className="flex items-center space-x-2 text-textSecondary">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Week of {currentWeek.toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {weekDays.map((day) => (
                <div key={day} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-textPrimary mb-3 capitalize">{day}</h3>
                  <div className="grid md:grid-cols-3 gap-3">
                    {mealTypes.map((mealType) => (
                      <div key={mealType} className="space-y-2">
                        <label className="block text-sm font-medium text-textSecondary capitalize">
                          {mealType}
                        </label>
                        <input
                          type="text"
                          value={mealPlan[day][mealType]}
                          onChange={(e) => updateMeal(day, mealType, e.target.value)}
                          placeholder="Add meal..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Grocery List */}
        <div>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-textPrimary">Grocery List</h2>
              <button className="text-primary hover:text-primary/80 text-sm flex items-center space-x-1">
                <ShoppingCart className="w-4 h-4" />
                <span>Shop Now</span>
              </button>
            </div>
            
            <div className="space-y-3">
              {groceryList.map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleGroceryItem(item.id)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <div className="flex-1">
                    <p className={`text-sm ${item.checked ? 'line-through text-textSecondary' : 'text-textPrimary'}`}>
                      {item.item}
                    </p>
                    <p className="text-xs text-textSecondary">{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">
                  {groceryList.filter(item => item.checked).length} of {groceryList.length} items
                </span>
                <span className="text-textSecondary">Est. $85-95</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default MealPlanning