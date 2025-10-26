import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChefHat, Search, Sparkles, Clock, Users, TrendingDown, Heart, BookOpen } from 'lucide-react';

const recipes = [
  {
    id: 1,
    name: 'Air-Fried Aloo Tikki',
    originalOil: 25,
    optimizedOil: 8,
    savings: 68,
    time: '20 mins',
    servings: 4,
    difficulty: 'Easy',
    category: 'Snacks',
    tips: ['Use air fryer instead of deep frying', 'Brush with minimal oil spray', 'Add breadcrumbs for crispiness']
  },
  {
    id: 2,
    name: 'Baked Samosa',
    originalOil: 30,
    optimizedOil: 10,
    savings: 67,
    time: '35 mins',
    servings: 6,
    difficulty: 'Medium',
    category: 'Snacks',
    tips: ['Bake at 180°C instead of frying', 'Brush with egg wash for golden color', 'Use phyllo sheets for lighter crust']
  },
  {
    id: 3,
    name: 'Steamed Momos',
    originalOil: 20,
    optimizedOil: 2,
    savings: 90,
    time: '25 mins',
    servings: 4,
    difficulty: 'Medium',
    category: 'Snacks',
    tips: ['Steam instead of fry', 'Use lean chicken or vegetables', 'Serve with low-oil chutney']
  },
  {
    id: 4,
    name: 'Grilled Paneer Tikka',
    originalOil: 18,
    optimizedOil: 6,
    savings: 67,
    time: '30 mins',
    servings: 4,
    difficulty: 'Easy',
    category: 'Main Course',
    tips: ['Use yogurt marinade for moisture', 'Grill or bake instead of pan-fry', 'Add lemon juice for flavor']
  },
  {
    id: 5,
    name: 'Tadka Dal (Low Oil)',
    originalOil: 15,
    optimizedOil: 5,
    savings: 67,
    time: '40 mins',
    servings: 4,
    difficulty: 'Easy',
    category: 'Main Course',
    tips: ['Reduce tadka oil to 1 tsp', 'Add extra spices for flavor', 'Use pressure cooker for faster cooking']
  },
  {
    id: 6,
    name: 'Roti with Yogurt Spread',
    originalOil: 12,
    optimizedOil: 0,
    savings: 100,
    time: '15 mins',
    servings: 4,
    difficulty: 'Easy',
    category: 'Breakfast',
    tips: ['Skip oil in dough', 'Use dry tawa without ghee', 'Spread hung curd instead of butter']
  }
];

export function RecipeOptimizer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* AI Recommendation Banner */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 text-white">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1">AI-Powered Recipe Suggestions</h3>
              <p className="text-purple-50 text-sm">Based on your consumption patterns, we recommend trying low-oil breakfast recipes this week to reach your goals faster.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search for recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="Breakfast">Breakfast</TabsTrigger>
                <TabsTrigger value="Snacks">Snacks</TabsTrigger>
                <TabsTrigger value="Main Course">Main</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card key={recipe.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                  <ChefHat className="w-6 h-6 text-white" />
                </div>
                <Badge className="bg-green-100 text-green-700">
                  {recipe.savings}% less oil
                </Badge>
              </div>
              <CardTitle className="text-lg">{recipe.name}</CardTitle>
              <CardDescription>{recipe.category}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Clock className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{recipe.time}</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Users className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{recipe.servings} servings</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <TrendingDown className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{recipe.difficulty}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Original Oil:</span>
                  <span className="line-through text-red-600">{recipe.originalOil}g</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Optimized Oil:</span>
                  <span className="text-green-600">{recipe.optimizedOil}g</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-gray-600 mb-2">Quick Tips:</p>
                <ul className="space-y-1">
                  {recipe.tips.slice(0, 2).map((tip, index) => (
                    <li key={index} className="text-xs text-gray-700 flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Recipe
                </Button>
                <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                  <Heart className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Educational Section */}
      <Card>
        <CardHeader>
          <CardTitle>Oil Substitution Guide</CardTitle>
          <CardDescription>Smart alternatives to reduce oil without compromising taste</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="text-blue-900 mb-2">For Frying</h4>
              <p className="text-sm text-blue-700 mb-2">→ Use air fryer or bake at 200°C</p>
              <p className="text-xs text-blue-600">Reduces oil by 70-90%</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="text-green-900 mb-2">For Moisture</h4>
              <p className="text-sm text-green-700 mb-2">→ Use yogurt, lemon, or vegetable stock</p>
              <p className="text-xs text-green-600">Adds flavor, no oil needed</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="text-orange-900 mb-2">For Tadka</h4>
              <p className="text-sm text-orange-700 mb-2">→ Use 1 tsp oil with extra spices</p>
              <p className="text-xs text-orange-600">Reduces oil by 60%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
