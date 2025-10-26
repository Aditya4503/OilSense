import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Droplets, Leaf, TrendingDown, Award, ChefHat, Bell, Plus, Minus, Shield, Menu, Sparkles, CheckCircle2, Flag, Users, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface MobileHomeProps {
  language: string;
  onNavigate: (tab: string) => void;
  onMenuToggle?: () => void;
}

export function MobileHome({ language, onNavigate, onMenuToggle }: MobileHomeProps) {
  const [currentConsumption, setCurrentConsumption] = useState(15.2);
  const targetConsumption = 12;
  const nationalGoalReduction = 10; // 10% national goal
  const [oilQuantity, setOilQuantity] = useState(30);
  const [oilType, setOilType] = useState('groundnut');
  const [dishName, setDishName] = useState('');
  const [iotConnected, setIotConnected] = useState(false);
  
  const percentage = (currentConsumption / targetConsumption) * 100;
  const nationalContribution = ((18 / targetConsumption) * 100).toFixed(0); // User's contribution to national goal

  const handleIncrement = () => {
    setOilQuantity(prev => prev + 5);
  };

  const handleDecrement = () => {
    setOilQuantity(prev => Math.max(0, prev - 5));
  };

  const handleLogUsage = () => {
    if (!dishName) {
      toast.error('Please enter the dish name');
      return;
    }

    // Simulate adding to current consumption
    const quantityInKg = oilQuantity / 1000;
    setCurrentConsumption(prev => prev + quantityInKg);
    
    // USP #1: Multi-Level Verification
    toast.success(
      <div className="space-y-1">
        <p className="font-medium">Entry Logged Successfully! +10 Points</p>
        <p className="text-sm text-gray-600">Awaiting AI outlier check & community validation</p>
      </div>,
      { duration: 4000 }
    );
    
    // Reset form
    setOilQuantity(30);
    setDishName('');
  };

  const handleIoTToggle = (checked: boolean) => {
    if (checked) {
      toast.success('Connecting to Smart Kitchen Tracker...');
      setTimeout(() => {
        setIotConnected(true);
        toast.success(
          <div className="space-y-1">
            <p className="font-medium">Smart Kitchen Tracker Connected!</p>
            <p className="text-sm text-gray-600">Data secured & verified ✓</p>
          </div>,
          { duration: 3000 }
        );
      }, 1500);
    } else {
      setIotConnected(false);
      toast.info('Smart Kitchen Tracker disconnected');
    }
  };

  const insights = [
    {
      id: 1,
      type: 'ai',
      badge: 'AI INSIGHT',
      title: "Your 'Dal Tadka' used 20% less oil!",
      subtitle: 'Great job! Keep up the healthy cooking',
      icon: Sparkles,
      gradient: 'from-purple-500 to-pink-500',
      action: () => {/* Navigate to Analytics */}
    },
    {
      id: 2,
      type: 'savings',
      badge: 'NEW',
      title: "You've saved ₹250 this week!",
      subtitle: '75 Days Left in challenge',
      icon: Award,
      gradient: 'from-green-500 to-green-600',
      action: () => {/* Navigate to Analytics */}
    },
    {
      id: 3,
      type: 'recipe',
      badge: 'RECOMMENDED',
      title: 'Try Air-Fried Samosa',
      subtitle: 'Uses 83% less oil than deep-fried',
      icon: ChefHat,
      gradient: 'from-orange-500 to-red-500',
      action: () => onNavigate('recipes')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header with Hamburger Menu */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* Hamburger Menu */}
            <button 
              onClick={onMenuToggle}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
            >
              <Menu className="w-5 h-5 text-white" />
            </button>

            <div>
              <h1 className="text-white text-xl">SwasthTel</h1>
              <p className="text-green-100 text-xs">Your Health Partner</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative">
              <Bell className="w-5 h-5 text-white" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                3
              </div>
            </button>
          </div>
        </div>

        {/* USP #5: National Goal Alignment */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Flag className="w-4 h-4 text-white" />
            <p className="text-green-100 text-sm">Helping India Save 10%</p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl text-white">{currentConsumption.toFixed(1)}</span>
            <span className="text-green-100">/ {targetConsumption} KG</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="text-green-100 text-xs">3% Below Last Month</p>
            <Badge className="bg-orange-500 text-white border-0">
              {nationalContribution}% Contribution 🇮🇳
            </Badge>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Circular Progress Tracker with National Goal */}
        <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  {/* Background Circle */}
                  <circle
                    className="text-gray-200"
                    strokeWidth="12"
                    stroke="currentColor"
                    fill="transparent"
                    r="88"
                    cx="96"
                    cy="96"
                  />
                  {/* Green Progress */}
                  <circle
                    className="text-green-500"
                    strokeWidth="12"
                    strokeDasharray={2 * Math.PI * 88}
                    strokeDashoffset={2 * Math.PI * 88 * (1 - Math.min(currentConsumption / targetConsumption, 0.65))}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="88"
                    cx="96"
                    cy="96"
                  />
                  {/* Red Warning (if over) */}
                  {percentage > 65 && (
                    <circle
                      className="text-red-500"
                      strokeWidth="12"
                      strokeDasharray={2 * Math.PI * 88}
                      strokeDashoffset={2 * Math.PI * 88 * (1 - (percentage - 65) / 100)}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="88"
                      cx="96"
                      cy="96"
                    />
                  )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl text-gray-800 mb-1">{currentConsumption.toFixed(1)}</p>
                    <p className="text-sm text-gray-500">/ {targetConsumption} KG</p>
                  </div>
                </div>
                {/* Decorative Icons */}
                <div className="absolute top-4 left-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Droplets className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <Badge className="bg-green-100 text-green-700 mb-2">On Track!</Badge>
              <p className="text-sm text-gray-600 mb-1">3% Below Last Month</p>
              <p className="text-xs text-gray-500">You're helping India save 10%! 🇮🇳</p>
            </div>
          </CardContent>
        </Card>

        {/* USP #3: Log Oil Usage Card with IoT Toggle */}
        <Card className="shadow-lg border-2 border-green-200">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-gray-800">Log Oil Usage</h3>
              {/* USP #1: Verification Badge */}
              <Badge className="bg-blue-100 text-blue-700 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                AI Verified
              </Badge>
            </div>

            {iotConnected ? (
              /* USP #3: IoT Connected State - Show Live Sync */
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto relative">
                  <Droplets className="w-8 h-8 text-green-600" />
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-gray-800 mb-1">Live Sync Active</p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <p className="text-sm text-gray-600">Smart Kitchen Tracker connected</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-xs text-green-700">
                  <Shield className="w-3 h-3" />
                  <span>Data Secured & Verified ✓</span>
                </div>
              </div>
            ) : (
              /* Manual Entry State */
              <div className="space-y-4">
                {/* Quantity with +/- Buttons */}
                <div>
                  <Label className="text-sm text-gray-700 mb-2 block">Amount (ml)</Label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleDecrement}
                      className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-5 h-5 text-gray-700" />
                    </button>
                    <Input
                      type="number"
                      value={oilQuantity}
                      onChange={(e) => setOilQuantity(Math.max(0, parseInt(e.target.value) || 0))}
                      className="text-center flex-1"
                    />
                    <button
                      onClick={handleIncrement}
                      className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Oil Type - Tappable Dropdown */}
                <div>
                  <Label htmlFor="oil-type" className="text-sm text-gray-700">Oil Type</Label>
                  <Select value={oilType} onValueChange={setOilType}>
                    <SelectTrigger id="oil-type" className="mt-1">
                      <SelectValue placeholder="Select oil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="groundnut">Groundnut Oil</SelectItem>
                      <SelectItem value="mustard">Mustard Oil</SelectItem>
                      <SelectItem value="sunflower">Sunflower Oil</SelectItem>
                      <SelectItem value="olive">Olive Oil</SelectItem>
                      <SelectItem value="coconut">Coconut Oil</SelectItem>
                      <SelectItem value="ghee">Ghee</SelectItem>
                      <SelectItem value="refined">Refined Oil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Dish Prepared - Tappable Text Field */}
                <div>
                  <Label htmlFor="dish" className="text-sm text-gray-700">Dish Prepared</Label>
                  <Input
                    id="dish"
                    placeholder="e.g., Dal Tadka"
                    value={dishName}
                    onChange={(e) => setDishName(e.target.value)}
                    className="mt-1"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    This helps our AI recommend better recipes
                  </p>
                </div>
              </div>
            )}

            {/* USP #3: IoT Device Toggle */}
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm text-purple-900">Smart Kitchen Tracker</p>
                  <p className="text-xs text-purple-700">
                    {iotConnected ? 'Connected • Verified ✓' : 'Connect for auto-tracking'}
                  </p>
                </div>
              </div>
              <Switch checked={iotConnected} onCheckedChange={handleIoTToggle} />
            </div>

            {/* Log My Usage Button - Final Action */}
            {!iotConnected && (
              <Button
                onClick={handleLogUsage}
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12"
                size="lg"
              >
                Log My Usage
              </Button>
            )}
          </CardContent>
        </Card>

        {/* AI Nudge Engine - Horizontal Scrolling Carousel */}
        <div>
          <h3 className="text-gray-800 mb-3">AI Insights for You</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-shrink-0 w-80 snap-start"
                  onClick={insight.action}
                >
                  <Card className={`bg-gradient-to-r ${insight.gradient} border-0 text-white shadow-lg cursor-pointer hover:scale-105 transition-transform`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <Badge className="bg-yellow-400 text-yellow-900 mb-2 text-xs">{insight.badge}</Badge>
                          <p className="mb-1">{insight.title}</p>
                          <p className="text-white/80 text-sm">{insight.subtitle}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Icon Shortcuts */}
        <div className="grid grid-cols-3 gap-3">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => onNavigate('challenges')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl shadow-lg text-white hover:scale-105 transition-transform"
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <TrendingDown className="w-6 h-6" />
            </div>
            <span className="text-xs text-center">Reduce oil by 40%</span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            onClick={() => onNavigate('recipes')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl shadow-lg text-white hover:scale-105 transition-transform"
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <ChefHat className="w-6 h-6" />
            </div>
            <span className="text-xs text-center">Recipe tips</span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => onNavigate('challenges')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl shadow-lg text-white hover:scale-105 transition-transform"
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs text-center">Challenges</span>
          </motion.button>
        </div>

        {/* My Challenges Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800">My Challenges</h3>
            <button 
              onClick={() => onNavigate('challenges')}
              className="text-green-600 text-sm hover:underline"
            >
              Explore Challenges
            </button>
          </div>

          <div className="space-y-3">
            {/* Challenge Cards - Tappable */}
            <Card 
              className="shadow-md border-0 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate('challenges')}
            >
              <div className="h-32 bg-gradient-to-br from-orange-300 to-red-400 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChefHat className="w-16 h-16 text-white opacity-50" />
                </div>
              </div>
              <CardContent className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  <Badge className="bg-orange-100 text-orange-700">Ongoing</Badge>
                  <Badge className="bg-purple-100 text-purple-700">
                    <Users className="w-3 h-3 mr-1" />
                    Family
                  </Badge>
                </div>
                <h4 className="text-sm mb-1">Family Cooking Quest</h4>
                <p className="text-xs text-gray-600 mb-2">Use less than 500ml/week!</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>75 Days Left</span>
                  <span className="text-orange-600">View Details →</span>
                </div>
              </CardContent>
            </Card>

            <Card 
              className="shadow-md border-0 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate('challenges')}
            >
              <div className="h-32 bg-gradient-to-br from-yellow-300 to-yellow-400 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-16 h-16 text-white opacity-50" />
                </div>
              </div>
              <CardContent className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  <Badge className="bg-yellow-100 text-yellow-700">Popular</Badge>
                </div>
                <h4 className="text-sm mb-1">No Deep-Frying Challenge</h4>
                <p className="text-xs text-gray-600 mb-2">30 days oil-free snacks!</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>2000 pts</span>
                  <span className="text-green-600">Join Now →</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* USP #1: Data Security & Verification Badge */}
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-blue-900 mb-1">Multi-Level Verification</h4>
                <p className="text-sm text-blue-700">
                  AI outlier detection + Community validation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-700 mt-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Blockchain secured</span>
              </div>
              <span>•</span>
              <span>GDPR compliant</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
