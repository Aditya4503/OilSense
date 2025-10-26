import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, Award, Target, Flame, Droplet, Calendar, Trophy, ChevronRight } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', consumption: 45, target: 40 },
  { day: 'Tue', consumption: 38, target: 40 },
  { day: 'Wed', consumption: 42, target: 40 },
  { day: 'Thu', consumption: 35, target: 40 },
  { day: 'Fri', consumption: 33, target: 40 },
  { day: 'Sat', consumption: 39, target: 40 },
  { day: 'Sun', consumption: 32, target: 40 },
];

const monthlyProgress = [
  { month: 'Jan', actual: 1250, recommended: 960 },
  { month: 'Feb', actual: 1180, recommended: 960 },
  { month: 'Mar', actual: 1050, recommended: 960 },
  { month: 'Apr', actual: 980, recommended: 960 },
];

export function Dashboard() {
  const dailyProgress = (32.8 / 40) * 100;
  const monthlyProgress_percent = (980 / 1200) * 100;

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <Card className="bg-gradient-to-r from-green-500 to-green-600 border-0 text-white">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1">Great Progress! 18% Reduction This Month</h3>
              <p className="text-green-50 text-sm">You're contributing to the national goal of reducing oil consumption by 10%. Keep it up!</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Today's Consumption</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-green-600">32.8g</CardTitle>
              <span className="text-sm text-gray-500">/ 40g</span>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={dailyProgress} className="h-2" />
            <p className="text-xs text-green-600 mt-2">7.2g under target 🎉</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>This Month</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-blue-600">980g</CardTitle>
              <span className="text-sm text-gray-500">/ 1200g</span>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={monthlyProgress_percent} className="h-2" />
            <p className="text-xs text-blue-600 mt-2">18% below average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Streak</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-orange-600">12</CardTitle>
              <span className="text-sm text-gray-500">days</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-orange-600">
              <Flame className="w-4 h-4" />
              <span className="text-xs">Longest: 18 days</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Reward Points</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-purple-600">1,250</CardTitle>
              <Trophy className="w-5 h-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-purple-600">+150 this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Consumption Trend</CardTitle>
            <CardDescription>Daily oil usage vs. recommended target</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  labelStyle={{ color: '#374151' }}
                />
                <Line type="monotone" dataKey="consumption" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Progress</CardTitle>
            <CardDescription>Actual vs. recommended monthly consumption</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  labelStyle={{ color: '#374151' }}
                />
                <Area type="monotone" dataKey="actual" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="recommended" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Active Challenges */}
      <Card>
        <CardHeader>
          <CardTitle>Active Challenges</CardTitle>
          <CardDescription>Complete challenges to earn rewards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="text-purple-900">Weekend Warrior</h4>
                    <p className="text-sm text-purple-700">Stay under 35g/day this weekend</p>
                  </div>
                  <Badge className="bg-purple-600">+200 pts</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-purple-700">
                    <span>Progress: 1/2 days</span>
                    <span>50%</span>
                  </div>
                  <Progress value={50} className="h-2 bg-purple-200" />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Droplet className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="text-blue-900">Oil-Free Explorer</h4>
                    <p className="text-sm text-blue-700">Try 3 low-oil recipes this week</p>
                  </div>
                  <Badge className="bg-blue-600">+150 pts</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-blue-700">
                    <span>Progress: 2/3 recipes</span>
                    <span>67%</span>
                  </div>
                  <Progress value={67} className="h-2 bg-blue-200" />
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              View All Challenges <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Achievements</CardTitle>
          <CardDescription>Your health journey milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-sm text-yellow-900">First Week</p>
              <p className="text-xs text-yellow-700">Completed</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Trophy className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-900">10% Reducer</p>
              <p className="text-xs text-green-700">Unlocked</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Flame className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-sm text-orange-900">Hot Streak</p>
              <p className="text-xs text-orange-700">12 Days</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-blue-900">Monthly Goal</p>
              <p className="text-xs text-blue-700">In Progress</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
