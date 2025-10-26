import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plus, Droplets, Camera, Smartphone, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const recentEntries = [
  { id: 1, meal: 'Breakfast - Paratha', amount: 8, type: 'Sunflower Oil', time: '8:30 AM', verified: true },
  { id: 2, meal: 'Lunch - Dal Tadka', amount: 12, type: 'Mustard Oil', time: '1:15 PM', verified: true },
  { id: 3, meal: 'Snack - Samosa', amount: 6, type: 'Refined Oil', time: '5:00 PM', verified: false },
  { id: 4, meal: 'Dinner - Sabzi', amount: 7, type: 'Olive Oil', time: '8:45 PM', verified: true },
];

export function OilTracker() {
  const [mealName, setMealName] = useState('');
  const [oilAmount, setOilAmount] = useState('');
  const [oilType, setOilType] = useState('');

  const handleManualEntry = () => {
    if (!mealName || !oilAmount || !oilType) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Oil consumption logged successfully!');
    setMealName('');
    setOilAmount('');
    setOilType('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Manual Entry Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Log Oil Consumption</CardTitle>
              <CardDescription>Manually track your oil usage or connect IoT devices</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="manual" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                  <TabsTrigger value="iot">IoT Devices</TabsTrigger>
                </TabsList>

                <TabsContent value="manual" className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="meal">Meal/Dish Name</Label>
                      <Input
                        id="meal"
                        placeholder="e.g., Aloo Paratha, Dal Tadka"
                        value={mealName}
                        onChange={(e) => setMealName(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="amount">Oil Amount (grams)</Label>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="15"
                          value={oilAmount}
                          onChange={(e) => setOilAmount(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="oil-type">Oil Type</Label>
                        <Select value={oilType} onValueChange={setOilType}>
                          <SelectTrigger id="oil-type">
                            <SelectValue placeholder="Select oil type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sunflower">Sunflower Oil</SelectItem>
                            <SelectItem value="mustard">Mustard Oil</SelectItem>
                            <SelectItem value="groundnut">Groundnut Oil</SelectItem>
                            <SelectItem value="olive">Olive Oil</SelectItem>
                            <SelectItem value="coconut">Coconut Oil</SelectItem>
                            <SelectItem value="refined">Refined Oil</SelectItem>
                            <SelectItem value="ghee">Ghee</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                      <Camera className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm text-blue-900">Upload proof (optional)</p>
                        <p className="text-xs text-blue-700">Photo verification for community engagement</p>
                      </div>
                      <Button variant="outline" size="sm">Upload</Button>
                    </div>

                    <Button onClick={handleManualEntry} className="w-full bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Log Oil Usage
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="iot" className="space-y-4">
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Smartphone className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-green-900 mb-2">Connect Smart Kitchen Tracker</h3>
                    <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                      Link your IoT-enabled weight device to automatically track oil consumption in real-time
                    </p>
                    <Button className="bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add IoT Device
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-sm mb-3">Connected Devices</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                            <Droplets className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm">Kitchen Tracker #1</p>
                            <p className="text-xs text-gray-600">Last sync: 2 mins ago</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700">Active</Badge>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Today's Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <div className="relative inline-flex items-center justify-center">
                  <svg className="w-32 h-32">
                    <circle
                      className="text-gray-200"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                      r="56"
                      cx="64"
                      cy="64"
                    />
                    <circle
                      className="text-green-500"
                      strokeWidth="8"
                      strokeDasharray={2 * Math.PI * 56}
                      strokeDashoffset={2 * Math.PI * 56 * (1 - 32.8 / 40)}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="56"
                      cx="64"
                      cy="64"
                      style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                    />
                  </svg>
                  <div className="absolute">
                    <p className="text-green-600">32.8g</p>
                    <p className="text-xs text-gray-600">of 40g</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">7.2g remaining today</p>
                <Badge className="bg-green-100 text-green-700 mt-2">On Track</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Total Entries</span>
                <span>4</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Verified</span>
                <span className="text-green-600">3/4</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Most Used</span>
                <span>Mustard Oil</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Entries</CardTitle>
          <CardDescription>Your oil consumption history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm">{entry.meal}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <p className="text-xs text-gray-600">{entry.time}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm">{entry.amount}g</p>
                    <p className="text-xs text-gray-600">{entry.type}</p>
                  </div>
                  {entry.verified ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
