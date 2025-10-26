import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Trophy, Users, Crown, Medal, Star, TrendingUp, Flame, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface MobileChallengesProps {
  language: string;
}

const activeChallenges = [
  {
    id: 1,
    title: 'Weekend Warrior',
    description: 'Stay under 35g/day this weekend',
    progress: 1,
    goal: 2,
    reward: 200,
    category: 'individual',
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    id: 2,
    title: 'Family Health Quest',
    description: 'Get family under 12kg/year per person',
    progress: 3,
    goal: 4,
    reward: 300,
    category: 'family',
    gradient: 'from-blue-400 to-cyan-500'
  },
  {
    id: 3,
    title: 'Oil-Free Week',
    description: 'Try 5 zero-oil recipes',
    progress: 2,
    goal: 5,
    reward: 250,
    category: 'cooking',
    gradient: 'from-green-400 to-emerald-500'
  }
];

const exploreChallenges = [
  {
    id: 4,
    title: 'Community Savings Sprint',
    description: 'Collectively save 10,000g this month',
    participants: 523,
    reward: 500,
    category: 'community',
    gradient: 'from-orange-400 to-red-500'
  },
  {
    id: 5,
    title: 'No Deep-Frying Challenge',
    description: 'Avoid deep-fried foods for 30 days',
    participants: 1842,
    reward: 400,
    category: 'cooking',
    gradient: 'from-yellow-400 to-orange-500'
  },
  {
    id: 6,
    title: 'Reduce Oil by 40%',
    description: 'Cut your monthly oil usage by 40%',
    participants: 934,
    reward: 600,
    category: 'reduction',
    gradient: 'from-blue-400 to-purple-500'
  }
];

const leaderboard = [
  { rank: 1, name: 'Priya Sharma', city: 'Mumbai', reduction: 28, points: 2850, streak: 45 },
  { rank: 2, name: 'Rajesh Kumar', city: 'Delhi', reduction: 25, points: 2640, streak: 38 },
  { rank: 3, name: 'Anita Patel', city: 'Ahmedabad', reduction: 23, points: 2420, streak: 42 },
  { rank: 12, name: 'You', city: 'Chennai', reduction: 18, points: 1850, streak: 12, isCurrentUser: true },
];

export function MobileChallenges({ language }: MobileChallengesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [challengeFilter, setChallengeFilter] = useState('all'); // all, individual, family, school

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white text-xl">Community Challenges</h1>
            <p className="text-purple-100 text-xs">Family & School competitions</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
          <Input
            placeholder="Search challenges or members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-purple-200 backdrop-blur-md"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <p className="text-2xl text-white mb-1">1,250</p>
            <p className="text-purple-100 text-xs">Points</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Flame className="w-5 h-5 text-orange-300" />
              <p className="text-2xl text-white">12</p>
            </div>
            <p className="text-purple-100 text-xs">Day Streak</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <p className="text-2xl text-white mb-1">#12</p>
            <p className="text-purple-100 text-xs">Rank</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Tabs for My Challenges / Explore Challenges */}
        <Tabs defaultValue="my" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="my">My Challenges</TabsTrigger>
            <TabsTrigger value="explore">Explore Challenges</TabsTrigger>
          </TabsList>

          <TabsContent value="my" className="space-y-4 mt-0">
            {/* Active Challenges */}
            <div className="space-y-3">
              {activeChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="shadow-lg overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${challenge.gradient}`}></div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-gray-800 mb-1">{challenge.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                          <Badge variant="outline" className="text-xs">{challenge.category}</Badge>
                        </div>
                        <Badge className="bg-purple-600">+{challenge.reward} pts</Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Progress: {challenge.progress}/{challenge.goal}</span>
                          <span className="text-purple-600">{Math.round((challenge.progress / challenge.goal) * 100)}%</span>
                        </div>
                        <Progress value={(challenge.progress / challenge.goal) * 100} className="h-2" />
                      </div>

                      <Button variant="outline" size="sm" className="w-full mt-3">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="explore" className="space-y-4 mt-0">
            {/* USP #4: Challenge Type Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <button
                onClick={() => setChallengeFilter('all')}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  challengeFilter === 'all'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                All Challenges
              </button>
              <button
                onClick={() => setChallengeFilter('individual')}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  challengeFilter === 'individual'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                Individual
              </button>
              <button
                onClick={() => setChallengeFilter('family')}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  challengeFilter === 'family'
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                👨‍👩‍👧‍👦 Family
              </button>
              <button
                onClick={() => setChallengeFilter('school')}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  challengeFilter === 'school'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                🏫 School
              </button>
            </div>

            {/* Explore Challenges */}
            <div className="space-y-3">
              {exploreChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="shadow-lg overflow-hidden">
                    <div className={`h-20 bg-gradient-to-r ${challenge.gradient} relative`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Trophy className="w-12 h-12 text-white opacity-40" />
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-gray-800 mb-1">{challenge.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                        </div>
                        <Badge className="bg-green-600">+{challenge.reward} pts</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="w-4 h-4" />
                          <span>{challenge.participants.toLocaleString()} joined</span>
                        </div>
                        <Button size="sm" className="bg-gradient-to-r from-green-500 to-green-600">
                          Join Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Leaderboard */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800">Leaderboard</h2>
            <Badge variant="outline">This Month</Badge>
          </div>

          <Card className="shadow-lg">
            <CardContent className="p-0">
              <div className="space-y-0">
                {leaderboard.map((user, index) => (
                  <div
                    key={user.rank}
                    className={`flex items-center gap-3 p-4 ${
                      user.isCurrentUser
                        ? 'bg-gradient-to-r from-green-100 to-green-50'
                        : index < leaderboard.length - 1
                        ? 'border-b border-gray-100'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 w-12">
                      {user.rank === 1 && <Crown className="w-6 h-6 text-yellow-500" />}
                      {user.rank === 2 && <Medal className="w-6 h-6 text-gray-400" />}
                      {user.rank === 3 && <Medal className="w-6 h-6 text-orange-600" />}
                      {user.rank > 3 && (
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          <span className="text-sm text-gray-600">#{user.rank}</span>
                        </div>
                      )}
                    </div>

                    <Avatar className="w-10 h-10">
                      <AvatarFallback className={user.isCurrentUser ? 'bg-green-600 text-white' : 'bg-purple-600 text-white'}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 truncate">
                        {user.name}
                        {user.isCurrentUser && <span className="ml-1 text-green-600">(You)</span>}
                      </p>
                      <p className="text-xs text-gray-600">{user.city}</p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end mb-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm">{user.points}</span>
                      </div>
                      <p className="text-xs text-green-600">{user.reduction}% ↓</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full mt-3">
            View Full Leaderboard
          </Button>
        </div>

        {/* Community Stats */}
        <Card className="bg-gradient-to-r from-green-500 to-emerald-600 border-0 text-white shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">Community Impact</h3>
                <p className="text-green-100 text-sm">Together we're making a difference!</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl text-white mb-1">45K+</p>
                <p className="text-green-100 text-xs">Members</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-white mb-1">2.8M</p>
                <p className="text-green-100 text-xs">KG Saved</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-white mb-1">18%</p>
                <p className="text-green-100 text-xs">Avg. Drop</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
