import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BookOpen, Video, FileText, Award, PlayCircle, CheckCircle2, Clock, Languages } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Healthy Cooking Basics',
    description: 'Learn fundamentals of low-oil cooking techniques',
    modules: 6,
    duration: '2 hours',
    progress: 67,
    completed: 4,
    language: 'Hindi & English',
    level: 'Beginner',
    category: 'Cooking'
  },
  {
    id: 2,
    title: 'Understanding Edible Oils',
    description: 'Science behind different oils and their health impacts',
    modules: 4,
    duration: '1.5 hours',
    progress: 100,
    completed: 4,
    language: 'Hindi & English',
    level: 'Beginner',
    category: 'Nutrition'
  },
  {
    id: 3,
    title: 'Indian Cuisine Low-Oil Mastery',
    description: 'Traditional recipes adapted for healthier cooking',
    modules: 8,
    duration: '3 hours',
    progress: 25,
    completed: 2,
    language: 'Tamil & English',
    level: 'Intermediate',
    category: 'Cooking'
  },
  {
    id: 4,
    title: 'Family Nutrition Planning',
    description: 'Create balanced meal plans for your family',
    modules: 5,
    duration: '2 hours',
    progress: 0,
    completed: 0,
    language: 'Hindi & English',
    level: 'Beginner',
    category: 'Nutrition'
  }
];

const articles = [
  {
    id: 1,
    title: 'The Economic Impact of Oil Reduction in India',
    excerpt: 'How reducing oil consumption can save billions in healthcare and imports',
    readTime: '5 min',
    category: 'Economics'
  },
  {
    id: 2,
    title: '10 Air Fryer Recipes for Indian Snacks',
    excerpt: 'Crispy samosas, pakoras, and more with 70% less oil',
    readTime: '8 min',
    category: 'Recipes'
  },
  {
    id: 3,
    title: 'Understanding ICMR Guidelines for Oil Consumption',
    excerpt: 'Recommended daily intake and why it matters',
    readTime: '6 min',
    category: 'Health'
  },
  {
    id: 4,
    title: 'Regional Low-Oil Cooking Traditions',
    excerpt: 'Traditional healthy cooking methods from across India',
    readTime: '7 min',
    category: 'Culture'
  }
];

const videos = [
  {
    id: 1,
    title: 'How to Use an Air Fryer - Complete Guide',
    duration: '12:45',
    views: '45K',
    thumbnail: 'cooking'
  },
  {
    id: 2,
    title: 'Oil vs Health: The Science Explained',
    duration: '8:30',
    views: '62K',
    thumbnail: 'health'
  },
  {
    id: 3,
    title: 'Low-Oil Tadka Techniques',
    duration: '6:15',
    views: '38K',
    thumbnail: 'technique'
  },
  {
    id: 4,
    title: 'Family Success Story: 25% Reduction',
    duration: '10:20',
    views: '28K',
    thumbnail: 'story'
  }
];

export function Education() {
  return (
    <div className="space-y-6">
      {/* Featured Course */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-500 border-0 text-white">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1">
              <Badge className="bg-white/20 text-white mb-3">Featured Course</Badge>
              <h3 className="text-white mb-2">Atmanirbhar Bharat: Oil Independence Program</h3>
              <p className="text-blue-50 text-sm mb-4">
                Special curriculum aligned with national health goals. Learn how your choices impact India's economy and health.
              </p>
              <div className="flex items-center gap-4 text-sm text-blue-100">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  10 modules
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  4 hours
                </span>
                <span className="flex items-center gap-1">
                  <Languages className="w-4 h-4" />
                  12 languages
                </span>
              </div>
            </div>
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              Start Learning
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Learning Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Courses Completed</CardDescription>
            <CardTitle className="text-green-600">1/4</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={25} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Learning Hours</CardDescription>
            <CardTitle className="text-blue-600">3.5h</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-gray-600">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Certificates Earned</CardDescription>
            <CardTitle className="text-purple-600">2</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-600">Download available</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="courses" className="w-full">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
        </TabsList>

        {/* Courses Tab */}
        <TabsContent value="courses" className="mt-6">
          <div className="space-y-4">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="w-full lg:w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="mb-1">{course.title}</h4>
                            <p className="text-sm text-gray-600">{course.description}</p>
                          </div>
                          {course.progress === 100 && (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                          {course.progress > 0 && course.progress < 100 && (
                            <Badge className="bg-blue-100 text-blue-700">
                              In Progress
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {course.modules} modules
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Languages className="w-4 h-4" />
                            {course.language}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {course.level}
                          </Badge>
                        </div>
                      </div>

                      {course.progress > 0 && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>{course.completed}/{course.modules} modules completed</span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                      )}

                      <div className="flex gap-2">
                        {course.progress === 0 ? (
                          <Button className="bg-blue-600 hover:bg-blue-700">
                            <PlayCircle className="w-4 h-4 mr-2" />
                            Start Course
                          </Button>
                        ) : course.progress === 100 ? (
                          <Button variant="outline">
                            <Award className="w-4 h-4 mr-2" />
                            Download Certificate
                          </Button>
                        ) : (
                          <Button className="bg-blue-600 hover:bg-blue-700">
                            Continue Learning
                          </Button>
                        )}
                        <Button variant="outline">View Details</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Videos Tab */}
        <TabsContent value="videos" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map((video) => (
              <Card key={video.id} className="hover:shadow-md transition-shadow overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center group cursor-pointer">
                  <PlayCircle className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-base">{video.title}</CardTitle>
                  <CardDescription>{video.views} views</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Articles Tab */}
        <TabsContent value="articles" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Card key={article.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <span className="text-xs text-gray-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <CardTitle className="text-base">{article.title}</CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* School/Community Programs */}
      <Card>
        <CardHeader>
          <CardTitle>Community Programs</CardTitle>
          <CardDescription>Educational initiatives for schools and communities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
              <h4 className="text-green-900 mb-2">Mid-Day Meal Program</h4>
              <p className="text-sm text-green-700 mb-4">
                Special curriculum for school kitchens to implement low-oil cooking in mid-day meals
              </p>
              <Button variant="outline" size="sm">Learn More</Button>
            </div>

            <div className="p-5 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
              <h4 className="text-orange-900 mb-2">Community Workshops</h4>
              <p className="text-sm text-orange-700 mb-4">
                Free offline workshops in your area teaching healthy cooking practices
              </p>
              <Button variant="outline" size="sm">Find Workshops</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
