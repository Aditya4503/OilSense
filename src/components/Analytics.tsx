import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Activity, Heart, Droplet, Calendar } from 'lucide-react';

const monthlyData = [
  { month: 'Oct 24', consumption: 1380, target: 960, saved: 0 },
  { month: 'Nov 24', consumption: 1320, target: 960, saved: 60 },
  { month: 'Dec 24', consumption: 1250, target: 960, saved: 130 },
  { month: 'Jan 25', consumption: 1180, target: 960, saved: 200 },
  { month: 'Feb 25', consumption: 1050, target: 960, saved: 330 },
  { month: 'Mar 25', consumption: 1020, target: 960, saved: 360 },
  { month: 'Apr 25', consumption: 980, target: 960, saved: 400 },
];

const oilTypeDistribution = [
  { name: 'Mustard Oil', value: 35, color: '#f59e0b' },
  { name: 'Sunflower Oil', value: 28, color: '#3b82f6' },
  { name: 'Olive Oil', value: 15, color: '#10b981' },
  { name: 'Groundnut Oil', value: 12, color: '#8b5cf6' },
  { name: 'Refined Oil', value: 7, color: '#ef4444' },
  { name: 'Others', value: 3, color: '#6b7280' },
];

const mealBreakdown = [
  { meal: 'Breakfast', oil: 8, percentage: 24 },
  { meal: 'Lunch', oil: 14, percentage: 42 },
  { meal: 'Snacks', oil: 4, percentage: 12 },
  { meal: 'Dinner', oil: 7, percentage: 22 },
];

const healthMetrics = [
  { week: 'Week 1', weight: 72, bmi: 24.8 },
  { week: 'Week 2', weight: 71.8, bmi: 24.7 },
  { week: 'Week 3', weight: 71.5, bmi: 24.6 },
  { week: 'Week 4', weight: 71.2, bmi: 24.5 },
];

const savingsData = [
  { category: 'Health Costs', amount: 1250, icon: Heart },
  { category: 'Oil Purchase', amount: 680, icon: Droplet },
  { category: 'Total Savings', amount: 1930, icon: TrendingDown }
];

export function Analytics() {
  const totalReduction = ((1380 - 980) / 1380 * 100).toFixed(1);
  const monthlyTarget = 960;
  const currentConsumption = 980;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Reduction</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-green-600">{totalReduction}%</CardTitle>
              <TrendingDown className="w-5 h-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-gray-600">Since Oct 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Monthly Average</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-blue-600">{currentConsumption}g</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              <span className="text-xs text-blue-600">Target: {monthlyTarget}g</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Oil Saved</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-purple-600">2.8kg</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-gray-600">Last 7 months</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Health Score</CardDescription>
            <div className="flex items-baseline gap-2">
              <CardTitle className="text-orange-600">85/100</CardTitle>
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <Badge className="bg-orange-100 text-orange-700 text-xs">Improving</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <Tabs defaultValue="consumption" className="w-full">
        <TabsList>
          <TabsTrigger value="consumption">Consumption Trends</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
          <TabsTrigger value="health">Health Impact</TabsTrigger>
          <TabsTrigger value="savings">Savings</TabsTrigger>
        </TabsList>

        <TabsContent value="consumption" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>7-Month Consumption Trend</CardTitle>
              <CardDescription>Your oil consumption vs. recommended levels</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fillOpacity={1} fill="url(#colorConsumption)" name="Actual Consumption (g)" />
                  <Area type="monotone" dataKey="target" stroke="#10b981" fillOpacity={1} fill="url(#colorTarget)" name="Recommended (g)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Progressive Savings</CardTitle>
              <CardDescription>Cumulative oil saved over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Line type="monotone" dataKey="saved" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} name="Oil Saved (g)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Oil Type Distribution</CardTitle>
                <CardDescription>Which oils you use most</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={oilTypeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {oilTypeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meal-wise Breakdown</CardTitle>
                <CardDescription>Oil consumption by meal type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mealBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="meal" stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      labelStyle={{ color: '#374151' }}
                    />
                    <Bar dataKey="oil" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Oil (g)" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {mealBreakdown.map((meal) => (
                    <div key={meal.meal} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{meal.meal}</span>
                      <div className="flex items-center gap-2">
                        <span>{meal.oil}g</span>
                        <Badge variant="outline" className="text-xs">{meal.percentage}%</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="health" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Health Metrics Tracking</CardTitle>
              <CardDescription>Impact of reduced oil consumption on your health</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={healthMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis yAxisId="left" stroke="#6b7280" style={{ fontSize: '12px' }} domain={[70, 73]} />
                  <YAxis yAxisId="right" orientation="right" stroke="#6b7280" style={{ fontSize: '12px' }} domain={[24, 25]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} name="Weight (kg)" />
                  <Line yAxisId="right" type="monotone" dataKey="bmi" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} name="BMI" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Cardiovascular Risk</p>
                    <p className="text-green-600">Reduced by 12%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Cholesterol Level</p>
                    <p className="text-blue-600">Improved</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Body Fat %</p>
                    <p className="text-purple-600">-1.2%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="savings" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {savingsData.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.category} className="bg-gradient-to-br from-green-50 to-emerald-50">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{item.category}</p>
                        <p className="text-green-600">₹{item.amount}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Economic Impact Analysis</CardTitle>
              <CardDescription>Your contribution to national health and economy</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="text-blue-900 mb-2">Personal Savings (7 months)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Oil not purchased</span>
                        <span className="text-blue-700">₹680</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Potential health costs avoided</span>
                        <span className="text-blue-700">₹1,250</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-blue-200">
                        <span>Total Savings</span>
                        <span className="text-blue-600">₹1,930</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="text-green-900 mb-2">National Contribution</h4>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p className="flex items-start gap-2">
                        <TrendingDown className="w-4 h-4 text-green-600 mt-0.5" />
                        <span>Your 29% reduction helps India save on oil imports</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Heart className="w-4 h-4 text-green-600 mt-0.5" />
                        <span>Contributing to reducing NCDs burden (projected ₹458 trillion by 2030)</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-green-600 mt-0.5" />
                        <span>Supporting Atmanirbhar Bharat initiative</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
