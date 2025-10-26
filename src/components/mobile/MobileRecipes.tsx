import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search, ChefHat, Clock, Users, TrendingDown, Heart, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface MobileRecipesProps {
  language: string;
}

const recipes = [
  {
    id: 1,
    name: 'Air-Fried Samosa',
    category: 'Snacks',
    time: '35 mins',
    servings: 6,
    originalOil: 30,
    optimizedOil: 10,
    savings: 67,
    image: 'samosa',
    tips: ['Bake at 180°C instead of frying', 'Brush with egg wash for golden color']
  },
  {
    id: 2,
    name: 'Steamed Momos',
    category: 'Snacks',
    time: '25 mins',
    servings: 4,
    originalOil: 20,
    optimizedOil: 2,
    savings: 90,
    image: 'momos',
    tips: ['Steam instead of fry', 'Use lean chicken or vegetables']
  },
  {
    id: 3,
    name: 'Grilled Paneer Tikka',
    category: 'Main Course',
    time: '30 mins',
    servings: 4,
    originalOil: 18,
    optimizedOil: 6,
    savings: 67,
    image: 'paneer',
    tips: ['Use yogurt marinade', 'Grill instead of pan-fry']
  },
  {
    id: 4,
    name: 'Air-Fried Aloo Tikki',
    category: 'Snacks',
    time: '20 mins',
    servings: 4,
    originalOil: 25,
    optimizedOil: 8,
    savings: 68,
    image: 'tikki',
    tips: ['Use air fryer', 'Add breadcrumbs for crispiness']
  },
  {
    id: 5,
    name: 'Low-Oil Dal Tadka',
    category: 'Main Course',
    time: '40 mins',
    servings: 4,
    originalOil: 15,
    optimizedOil: 5,
    savings: 67,
    image: 'dal',
    tips: ['Reduce tadka oil to 1 tsp', 'Add extra spices for flavor']
  },
];

export function MobileRecipes({ language }: MobileRecipesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white text-xl">Recipe Optimizer</h1>
            <p className="text-orange-100 text-xs">AI-powered low-oil recipes</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-300" />
          <Input
            placeholder="Search for ingredients or dish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-orange-200 backdrop-blur-md"
          />
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* AI Recommendation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 text-white shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="mb-1">AI Recommendation</p>
                  <p className="text-purple-100 text-sm">Based on your consumption, try breakfast recipes with 0g oil!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            All Recipes
          </button>
          <button
            onClick={() => setSelectedCategory('Snacks')}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === 'Snacks'
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            Snacks
          </button>
          <button
            onClick={() => setSelectedCategory('Main Course')}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === 'Main Course'
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            Main Course
          </button>
        </div>

        {/* Recipe Cards */}
        <div className="space-y-4">
          {filteredRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                {/* Recipe Image/Placeholder */}
                <div className="h-40 bg-gradient-to-br from-orange-300 to-red-400 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ChefHat className="w-20 h-20 text-white opacity-40" />
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white shadow-lg">
                      <TrendingDown className="w-3 h-3 mr-1" />
                      {recipe.savings}% less oil
                    </Badge>
                  </div>
                  <button className="absolute top-3 left-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Heart className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-gray-800">{recipe.name}</h3>
                    </div>
                    <Badge variant="outline" className="text-xs">{recipe.category}</Badge>
                  </div>

                  {/* Recipe Info */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs">{recipe.time}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-xs">{recipe.servings} servings</span>
                    </div>
                  </div>

                  {/* USP: Before vs. After Comparison */}
                  <div className="p-3 bg-gradient-to-r from-red-50 to-green-50 rounded-lg mb-3 border border-gray-200">
                    <p className="text-xs text-gray-700 mb-2">AI Oil Optimization:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-center p-2 bg-red-100 rounded">
                        <p className="text-xs text-red-700 mb-1">Before</p>
                        <p className="text-red-900 line-through">{recipe.originalOil}ml</p>
                      </div>
                      <div className="text-center p-2 bg-green-100 rounded">
                        <p className="text-xs text-green-700 mb-1">After (AI)</p>
                        <p className="text-green-900">{recipe.optimizedOil}ml</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <Badge className="bg-green-600 text-white text-xs">
                        Oil Saved: {recipe.originalOil - recipe.optimizedOil}ml
                      </Badge>
                      <Badge className="bg-blue-500 text-white text-xs">
                        Healthier Choice ✓
                      </Badge>
                    </div>
                  </div>

                  {/* Quick Tips */}
                  <div className="p-3 bg-orange-50 rounded-lg mb-3">
                    <p className="text-xs text-orange-900 mb-2">Quick Tips:</p>
                    <ul className="space-y-1">
                      {recipe.tips.slice(0, 2).map((tip, idx) => (
                        <li key={idx} className="text-xs text-orange-700 flex items-start gap-2">
                          <span className="text-orange-500">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <BookOpen className="w-4 h-4 mr-2" />
                      View Recipe
                    </Button>
                    <Button size="sm" className="flex-1 bg-orange-500 hover:bg-orange-600">
                      Try This
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Substitution Guide */}
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md">
          <CardContent className="p-4">
            <h3 className="text-gray-800 mb-3">Oil Substitution Guide</h3>
            <div className="space-y-2">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-800 mb-1">For Frying</p>
                <p className="text-xs text-gray-600">→ Use air fryer (70-90% less oil)</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-800 mb-1">For Moisture</p>
                <p className="text-xs text-gray-600">→ Use yogurt or vegetable stock</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-800 mb-1">For Tadka</p>
                <p className="text-xs text-gray-600">→ 1 tsp oil + extra spices (60% less)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
