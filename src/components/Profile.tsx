import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Switch } from "./ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  User,
  Settings,
  Bell,
  Shield,
  Award,
  Download,
  Edit,
  Save,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 98765 43210",
    city: "Chennai",
    state: "Tamil Nadu",
    familySize: "4",
    dailyTarget: "40",
  });

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="py-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="bg-gradient-to-br from-green-500 to-green-600 text-white text-2xl">
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left">
              <h2 className="mb-1">{profile.name}</h2>
              <p className="text-gray-600 mb-4">
                {profile.city}, {profile.state}
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Badge className="bg-green-100 text-green-700">
                  12-day Streak
                </Badge>
                <Badge className="bg-purple-100 text-purple-700">
                  1,250 Points
                </Badge>
                <Badge className="bg-blue-100 text-blue-700">
                  18% Reducer
                </Badge>
              </div>
            </div>
            <Button
              variant={isEditing ? "default" : "outline"}
              onClick={() =>
                isEditing ? handleSave() : setIsEditing(true)
              }
              className={
                isEditing
                  ? "bg-green-600 hover:bg-green-700"
                  : ""
              }
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="personal" className="w-full">
        <TabsList>
          <TabsTrigger value="personal">
            <User className="w-4 h-4 mr-2" />
            Personal Info
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </TabsTrigger>
          <TabsTrigger value="achievements">
            <Award className="w-4 h-4 mr-2" />
            Achievements
          </TabsTrigger>
        </TabsList>

        {/* Personal Info Tab */}
        <TabsContent value="personal" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Manage your account details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          name: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          email: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          phone: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="family">Family Size</Label>
                    <Input
                      id="family"
                      type="number"
                      value={profile.familySize}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          familySize: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={profile.city}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          city: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={profile.state}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          state: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="mb-4">Health Goals</h4>
                  <div className="space-y-2">
                    <Label htmlFor="target">
                      Daily Oil Target (grams)
                    </Label>
                    <Input
                      id="target"
                      type="number"
                      value={profile.dailyTarget}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          dailyTarget: e.target.value,
                        })
                      }
                      disabled={!isEditing}
                    />
                    <p className="text-xs text-gray-600">
                      ICMR recommends 12kg/year (≈33g/day)
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent
          value="settings"
          className="mt-6 space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                </div>
              </CardTitle>
              <CardDescription>
                Manage your notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Daily Reminders</Label>
                  <p className="text-sm text-gray-600">
                    Get reminded to log your oil consumption
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Challenge Updates</Label>
                  <p className="text-sm text-gray-600">
                    Notifications about new challenges and
                    progress
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-gray-600">
                    Receive weekly consumption summary
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Recipe Suggestions</Label>
                  <p className="text-sm text-gray-600">
                    AI-powered low-oil recipe recommendations
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Privacy & Data
                </div>
              </CardTitle>
              <CardDescription>
                Control your data sharing preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Anonymous Data Sharing</Label>
                  <p className="text-sm text-gray-600">
                    Help improve national health statistics
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Community Leaderboard</Label>
                  <p className="text-sm text-gray-600">
                    Show my progress on public leaderboards
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>IoT Device Sync</Label>
                  <p className="text-sm text-gray-600">
                    Auto-sync with Smart Kitchen Trackers
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-700 mb-3">
                  Your data is encrypted and stored securely. We
                  follow strict privacy guidelines to protect
                  your information.
                </p>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download My Data
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Connected Devices</CardTitle>
              <CardDescription>
                Manage your IoT devices
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <p className="text-sm">
                    Smart Kitchen Tracker #1
                  </p>
                  <p className="text-xs text-gray-600">
                    Last synced: 2 mins ago
                  </p>
                </div>
                <Badge className="bg-green-600">Active</Badge>
              </div>
              <Button variant="outline" className="w-full">
                Add New Device
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent
          value="achievements"
          className="mt-6 space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Your Achievements</CardTitle>
              <CardDescription>
                Milestones you've unlocked on your journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border-2 border-yellow-300">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-yellow-900 mb-1">
                    First Week
                  </p>
                  <p className="text-xs text-yellow-700">
                    Completed
                  </p>
                </div>

                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-300">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-green-900 mb-1">
                    10% Reducer
                  </p>
                  <p className="text-xs text-green-700">
                    Unlocked
                  </p>
                </div>

                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border-2 border-orange-300">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-orange-900 mb-1">
                    Streak Master
                  </p>
                  <p className="text-xs text-orange-700">
                    12 Days
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg border-2 border-gray-200 opacity-50">
                  <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-3">
                    <Award className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-sm text-gray-700 mb-1">
                    20% Hero
                  </p>
                  <p className="text-xs text-gray-600">
                    Locked
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg border-2 border-gray-200 opacity-50">
                  <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-3">
                    <Award className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-sm text-gray-700 mb-1">
                    Champion
                  </p>
                  <p className="text-xs text-gray-600">
                    Locked
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg border-2 border-gray-200 opacity-50">
                  <div className="w-16 h-16 mx-auto bg-gray-300 rounded-full flex items-center justify-center mb-3">
                    <Award className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-sm text-gray-700 mb-1">
                    Legend
                  </p>
                  <p className="text-xs text-gray-600">
                    Locked
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Certificates</CardTitle>
              <CardDescription>
                Download your achievement certificates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <p className="text-sm text-blue-900">
                    Course Completion: Healthy Cooking Basics
                  </p>
                  <p className="text-xs text-blue-700">
                    Completed on Feb 15, 2025
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <p className="text-sm text-green-900">
                    10% Reduction Achievement
                  </p>
                  <p className="text-xs text-green-700">
                    Earned on Mar 10, 2025
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}