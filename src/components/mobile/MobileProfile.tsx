import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  Edit, TrendingDown, Heart, Flame, Trophy,
  Award, Medal, Star, ChevronRight, Users,
  GraduationCap, ChefHat, Target, Zap, Crown
} from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

interface MobileProfileProps {
  language: string;
  onNavigate: (tab: string) => void;
}

// Mock data for daily consumption trend
const consumptionData = [
  { day: 'Mon', ml: 45 },
  { day: 'Tue', ml: 42 },
  { day: 'Wed', ml: 38 },
  { day: 'Thu', ml: 40 },
  { day: 'Fri', ml: 35 },
  { day: 'Sat', ml: 32 },
  { day: 'Sun', ml: 30 }
];

const badges = [
  { id: 1, name: 'Low-Oil Chef', icon: ChefHat, color: 'from-orange-400 to-orange-500', unlocked: true },
  { id: 2, name: 'Family Champion', icon: Users, color: 'from-green-400 to-green-500', unlocked: true },
  { id: 3, name: '10% Saver', icon: Target, color: 'from-blue-400 to-blue-500', unlocked: true },
  { id: 4, name: 'Streak Master', icon: Flame, color: 'from-red-400 to-red-500', unlocked: true },
  { id: 5, name: 'Health Hero', icon: Heart, color: 'from-pink-400 to-pink-500', unlocked: true },
  { id: 6, name: 'Top Performer', icon: Crown, color: 'from-yellow-400 to-yellow-500', unlocked: false },
  { id: 7, name: 'Recipe Master', icon: Star, color: 'from-purple-400 to-purple-500', unlocked: false },
  { id: 8, name: 'Community Leader', icon: Zap, color: 'from-indigo-400 to-indigo-500', unlocked: false }
];

export function MobileProfile({ language, onNavigate }: MobileProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 pt-12 pb-8 rounded-b-3xl shadow-lg relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <Avatar className="w-16 h-16 border-4 border-white/30">
              <AvatarFallback className="bg-gradient-to-br from-green-700 to-green-800 text-white">
                PS
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-white text-xl">Priya Sharma</h1>
              <div className="flex items-center gap-2 mt-1">
                <Trophy className="w-4 h-4 text-yellow-300" />
                <span className="text-yellow-300">1,250 Points</span>
              </div>
            </div>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Edit className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Personal Analytics Section */}
        <div>
          <h2 className="text-gray-800 mb-4">Your Progress</h2>
          
          {/* Avg Daily Consumption Card with Graph */}
          <Card className="shadow-md mb-3">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-600">Avg. Daily Consumption</p>
                  <p className="text-2xl text-green-600 mt-1">36ml</p>
                  <p className="text-xs text-green-700">↓ 18% from last week</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="h-20 -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={consumptionData}>
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#888" />
                    <YAxis hide />
                    <Line 
                      type="monotone" 
                      dataKey="ml" 
                      stroke="#16a34a" 
                      strokeWidth={2}
                      dot={{ fill: '#16a34a', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Other Analytics Cards */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="shadow-md">
              <CardContent className="p-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <Heart className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-2xl text-blue-600">2.8L</p>
                <p className="text-xs text-gray-600 mt-1">Oil Saved (This Month)</p>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardContent className="p-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-green-600">₹</span>
                </div>
                <p className="text-2xl text-green-600">₹420</p>
                <p className="text-xs text-gray-600 mt-1">Money Saved</p>
              </CardContent>
            </Card>
          </div>

          {/* Streak Card */}
          <Card className="mt-3 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-orange-900">Current Streak</p>
                  <p className="text-2xl text-orange-600">15 Days</p>
                  <p className="text-xs text-orange-700">Under-Target! Keep it up! 🔥</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badges & Achievements Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-800">Badges & Achievements</h2>
            <Badge className="bg-purple-100 text-purple-700">
              {badges.filter(b => b.unlocked).length}/{badges.length}
            </Badge>
          </div>
          
          {/* Horizontal Scrollable Badges */}
          <div className="overflow-x-auto -mx-4 px-4 pb-2">
            <div className="flex gap-4 min-w-max">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex flex-col items-center"
                  >
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg ${
                      badge.unlocked
                        ? `bg-gradient-to-br ${badge.color}`
                        : 'bg-gray-200'
                    }`}>
                      <Icon className={`w-10 h-10 ${badge.unlocked ? 'text-white' : 'text-gray-400'}`} />
                    </div>
                    <p className={`text-xs text-center mt-2 w-20 ${
                      badge.unlocked ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      {badge.name}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Community Link Section */}
        <div>
          <h2 className="text-gray-800 mb-4">My Community</h2>
          
          <Card 
            className="bg-gradient-to-br from-green-50 to-emerald-50 shadow-md border-green-200 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('challenges')}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-green-900">My Family's Progress</h3>
                  <p className="text-sm text-green-700">Sharma Family • 4 members</p>
                </div>
                <ChevronRight className="w-5 h-5 text-green-600" />
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-xl text-green-600">8.2kg</p>
                  <p className="text-xs text-gray-600 mt-1">Total Saved</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="flex items-center justify-center gap-1">
                    <Medal className="w-4 h-4 text-orange-500" />
                    <p className="text-xl text-orange-600">#24</p>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Family Rank</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-xl text-purple-600">3,450</p>
                  <p className="text-xs text-gray-600 mt-1">Points</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="mt-3 bg-gradient-to-br from-orange-50 to-yellow-50 shadow-md border-orange-200 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('challenges')}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-orange-900">My School's Rank</h3>
                  <p className="text-sm text-orange-700">Delhi Public School</p>
                </div>
                <ChevronRight className="w-5 h-5 text-orange-600" />
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-xl text-orange-600">425kg</p>
                  <p className="text-xs text-gray-600 mt-1">Total Saved</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="flex items-center justify-center gap-1">
                    <Trophy className="w-4 h-4 text-green-500" />
                    <p className="text-xl text-green-600">#7</p>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">City Rank</p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-xl text-purple-600">850</p>
                  <p className="text-xs text-gray-600 mt-1">Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Achievements */}
        <div>
          <h2 className="text-gray-800 mb-4">Recent Achievements</h2>
          <Card className="shadow-md">
            <CardContent className="p-0">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">10% Oil Reduction Milestone</p>
                  <p className="text-xs text-gray-500">Achieved on March 10, 2025</p>
                </div>
              </div>
              
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">15-Day Streak Achievement</p>
                  <p className="text-xs text-gray-500">Active streak ongoing!</p>
                </div>
              </div>
              
              <div className="p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">Family Champion Badge</p>
                  <p className="text-xs text-gray-500">Earned on February 28, 2025</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
