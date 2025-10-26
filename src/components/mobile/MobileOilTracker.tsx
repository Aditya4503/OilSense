import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, Droplets, Plus, Camera, CheckCircle2, Smartphone, Clock, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface MobileOilTrackerProps {
  language: string;
}

const recentEntries = [
  { id: 1, dish: 'Dal Tadka', amount: 12, oil: 'Mustard Oil', time: '1:15 PM', verified: true },
  { id: 2, dish: 'Aloo Paratha', amount: 8, oil: 'Ghee', time: '8:30 AM', verified: true },
  { id: 3, dish: 'Vegetable Curry', amount: 10, oil: 'Sunflower Oil', time: 'Yesterday', verified: true },
];

export function MobileOilTracker({ language }: MobileOilTrackerProps) {
  const [showLogEntry, setShowLogEntry] = useState(false);
  const [amount, setAmount] = useState('');
  const [oilType, setOilType] = useState('');
  const [dishName, setDishName] = useState('');

  const handleLog = () => {
    if (!amount || !oilType || !dishName) {
      toast.error('Please fill all fields');
      return;
    }
    toast.success('Oil consumption logged successfully!');
    setAmount('');
    setOilType('');
    setDishName('');
    setShowLogEntry(false);
  };

  const todayTotal = 30;
  const todayTarget = 40;
  const percentage = (todayTotal / todayTarget) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white text-xl">Oil Tracker</h1>
              <p className="text-blue-100 text-xs">Track your daily consumption</p>
            </div>
          </div>
        </div>

        {/* Today's Progress */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
          <p className="text-blue-100 text-sm mb-2">Today's Usage</p>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl text-white">{todayTotal}g</span>
            <span className="text-blue-100">/ {todayTarget}g</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-white h-full rounded-full"
            />
          </div>
          <p className="text-blue-100 text-xs mt-2">{todayTarget - todayTotal}g remaining</p>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Quick Log Button */}
        {!showLogEntry && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={() => setShowLogEntry(true)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg h-14"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Log Oil Usage
            </Button>
          </motion.div>
        )}

        {/* Log Entry Form */}
        {showLogEntry && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="shadow-lg border-2 border-green-200">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-800">Log Consumption</h3>
                  <button
                    onClick={() => setShowLogEntry(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="dish" className="text-sm text-gray-700">Dish Prepared</Label>
                    <Input
                      id="dish"
                      placeholder="e.g., Aloo Paratha"
                      value={dishName}
                      onChange={(e) => setDishName(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="amount" className="text-sm text-gray-700">Amount (ml)</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="30"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="oil-type" className="text-sm text-gray-700">Oil Type</Label>
                      <Select value={oilType} onValueChange={setOilType}>
                        <SelectTrigger id="oil-type" className="mt-1">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="groundnut">Groundnut Oil</SelectItem>
                          <SelectItem value="mustard">Mustard Oil</SelectItem>
                          <SelectItem value="sunflower">Sunflower Oil</SelectItem>
                          <SelectItem value="olive">Olive Oil</SelectItem>
                          <SelectItem value="ghee">Ghee</SelectItem>
                          <SelectItem value="refined">Refined Oil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <Camera className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <p className="text-sm text-blue-900">Add photo proof (optional)</p>
                      <p className="text-xs text-blue-700">For community verification</p>
                    </div>
                    <Button variant="outline" size="sm">Upload</Button>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowLogEntry(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleLog}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      Log Entry
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* IoT Device Connection */}
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-purple-900 mb-1">Smart Kitchen Tracker</h4>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-purple-700">Connected • Last sync: 2m ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Summary */}
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <h3 className="text-gray-800 mb-4">Today's Summary</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-2xl text-green-600 mb-1">{todayTotal}g</p>
                <p className="text-xs text-gray-600">Used</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-2xl text-blue-600 mb-1">{todayTarget - todayTotal}g</p>
                <p className="text-xs text-gray-600">Remaining</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-2xl text-orange-600 mb-1">3</p>
                <p className="text-xs text-gray-600">Entries</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Entries */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800">Recent Entries</h3>
            <Badge className="bg-green-100 text-green-700">
              <TrendingDown className="w-3 h-3 mr-1" />
              3/3 verified
            </Badge>
          </div>

          <div className="space-y-3">
            {recentEntries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: entry.id * 0.1 }}
              >
                <Card className="shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                          <Droplets className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm text-gray-800 mb-1">{entry.dish}</h4>
                          <p className="text-xs text-gray-600 mb-1">{entry.oil}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{entry.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-800 mb-1">{entry.amount}ml</p>
                        {entry.verified && (
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
