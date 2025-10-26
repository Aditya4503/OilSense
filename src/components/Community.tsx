import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Trophy, Users, Target, Award, Crown, Medal, Star, TrendingUp } from 'lucide-react';

const leaderboard = [
  { rank: 1, name: 'Priya Sharma', city: 'Mumbai', reduction: 28, points: 2850, streak: 45 },
  { rank: 2, name: 'Rajesh Kumar', city: 'Delhi', reduction: 25, points: 2640, streak: 38 },
  { rank: 3, name: 'Anita Patel', city: 'Ahmedabad', reduction: 23, points: 2420, streak: 42 },
  { rank: 4, name: 'Suresh Reddy', city: 'Hyderabad', reduction: 22, points: 2280, streak: 35 },
  { rank: 5, name: 'Meera Singh', city: 'Bangalore', reduction: 21, points: 2150, streak: 40 },
  { rank: 12, name: 'You', city: 'Chennai', reduction: 18, points: 1850, streak: 12, isCurrentUser: true },
];

const challenges = [
  {
    id: 1,
    title: 'Community Savings Sprint',
    description: 'Collectively save 10,000g of oil this month',
    progress: 7245,
    goal: 10000,
    participants: 523,
    reward: 500,
    endDate: 'Oct 31',
    type: 'community'
  },
  {
    id: 2,
    title: 'Family Health Challenge',
    description: 'Get your entire family under 12kg/year per person',
    progress: 3,
    goal: 4,
    participants: 1,
    reward: 300,
    endDate: 'Nov 15',
    type: 'family'
  },
  {
    id: 3,
    title: 'School Nutrition Week',
    description: 'Complete 5 low-oil lunch recipes',
    progress: 2,
    goal: 5,
    participants: 156,
    reward: 250,
    endDate: 'Nov 5',
    type: 'school'
  }
];

const groups = [
  { id: 1, name: 'Mumbai Health Warriors', members: 1245, avgReduction: 22, category: 'City' },
  { id: 2, name: 'Healthy Families India', members: 3420, avgReduction: 19, category: 'National' },
  { id: 3, name: 'School Kitchen Champions', members: 856, avgReduction: 25, category: 'School' },
  { id: 4, name: 'Corporate Wellness Club', members: 567, avgReduction: 17, category: 'Workplace' }
];

export function Community() {
  return (
    <div className="space-y-6">
      {/* Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 border-0 text-white">
          <CardContent className="py-6">
            <div className="flex items-center gap-4">
              <Users className="w-10 h-10 text-white/80" />
              <div>
                <p className="text-3xl text-white mb-1">45,678</p>
                <p className="text-purple-100 text-sm">Active Members</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 border-0 text-white">
          <CardContent className="py-6">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-10 h-10 text-white/80" />
              <div>
                <p className="text-3xl text-white mb-1">2.8M kg</p>
                <p className="text-green-100 text-sm">Oil Saved Collectively</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 border-0 text-white">
          <CardContent className="py-6">
            <div className="flex items-center gap-4">
              <Trophy className="w-10 h-10 text-white/80" />
              <div>
                <p className="text-3xl text-white mb-1">18.5%</p>
                <p className="text-orange-100 text-sm">Avg. Reduction Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Challenges */}
      <Card>
        <CardHeader>
          <CardTitle>Active Challenges</CardTitle>
          <CardDescription>Join community challenges and earn rewards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-blue-900">{challenge.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {challenge.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-blue-700">{challenge.description}</p>
                  </div>
                  <Badge className="bg-blue-600">+{challenge.reward} pts</Badge>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-sm text-blue-700">
                    <span>Progress: {challenge.progress}/{challenge.goal}</span>
                    <span>{Math.round((challenge.progress / challenge.goal) * 100)}%</span>
                  </div>
                  <Progress value={(challenge.progress / challenge.goal) * 100} className="h-2 bg-blue-200" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-blue-700">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {challenge.participants} participants
                    </span>
                    <span>Ends {challenge.endDate}</span>
                  </div>
                  <Button size="sm" variant="outline" className="text-blue-700 border-blue-300 hover:bg-blue-100">
                    View Details
                  </Button>
                </div>
              </div>
            ))}

            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Browse All Challenges
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>National Leaderboard</CardTitle>
          <CardDescription>Top performers this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  user.isCurrentUser
                    ? 'bg-gradient-to-r from-green-100 to-green-50 border-2 border-green-300'
                    : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-3">
                    {user.rank === 1 && (
                      <Crown className="w-6 h-6 text-yellow-500" />
                    )}
                    {user.rank === 2 && (
                      <Medal className="w-6 h-6 text-gray-400" />
                    )}
                    {user.rank === 3 && (
                      <Medal className="w-6 h-6 text-orange-600" />
                    )}
                    {user.rank > 3 && (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-sm text-gray-600">#{user.rank}</span>
                      </div>
                    )}
                    <Avatar>
                      <AvatarFallback className={user.isCurrentUser ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${user.isCurrentUser ? 'font-semibold' : ''}`}>
                      {user.name}
                      {user.isCurrentUser && <span className="ml-2 text-green-600">(You)</span>}
                    </p>
                    <p className="text-xs text-gray-600">{user.city}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm text-green-600">{user.reduction}% reduction</p>
                    <p className="text-xs text-gray-600">{user.streak} day streak</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{user.points}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Community Groups */}
      <Card>
        <CardHeader>
          <CardTitle>Join Community Groups</CardTitle>
          <CardDescription>Connect with like-minded individuals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groups.map((group) => (
              <div key={group.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="mb-1">{group.name}</h4>
                    <Badge variant="outline" className="text-xs">{group.category}</Badge>
                  </div>
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Members</span>
                    <span>{group.members.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Avg. Reduction</span>
                    <span className="text-green-600">{group.avgReduction}%</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Join Group
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Gallery */}
      <Card>
        <CardHeader>
          <CardTitle>Achievement Gallery</CardTitle>
          <CardDescription>Your earned badges and milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <p className="text-xs text-gray-700">First Week</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <p className="text-xs text-gray-700">10% Club</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center mb-2 shadow-lg">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <p className="text-xs text-gray-700">Streak Master</p>
            </div>
            <div className="text-center opacity-50">
              <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-2">
                <Medal className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-xs text-gray-500">20% Hero</p>
            </div>
            <div className="text-center opacity-50">
              <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-2">
                <Crown className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-xs text-gray-500">Champion</p>
            </div>
            <div className="text-center opacity-50">
              <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-2">
                <Star className="w-8 h-8 text-gray-500" />
              </div>
              <p className="text-xs text-gray-500">Legend</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
