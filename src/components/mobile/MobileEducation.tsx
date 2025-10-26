import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { GraduationCap, BookOpen, Video, FileText, Award, PlayCircle, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface MobileEducationProps {
  language: string;
}

const courses = [
  {
    id: 1,
    title: 'Healthy Cooking Basics',
    modules: 6,
    duration: '2 hours',
    progress: 67,
    completed: 4,
    level: 'Beginner',
    language: 'Hindi & English'
  },
  {
    id: 2,
    title: 'Understanding Edible Oils',
    modules: 4,
    duration: '1.5 hours',
    progress: 100,
    completed: 4,
    level: 'Beginner',
    language: 'Hindi & English'
  },
  {
    id: 3,
    title: 'Indian Low-Oil Cuisine',
    modules: 8,
    duration: '3 hours',
    progress: 25,
    completed: 2,
    level: 'Intermediate',
    language: 'Tamil & English'
  }
];

const videos = [
  { id: 1, title: 'How to Use an Air Fryer', duration: '12:45', views: '45K' },
  { id: 2, title: 'Oil vs Health Explained', duration: '8:30', views: '62K' },
  { id: 3, title: 'Low-Oil Tadka Techniques', duration: '6:15', views: '38K' }
];

const articles = [
  {
    id: 1,
    title: 'Economic Impact of Oil Reduction',
    readTime: '5 min',
    category: 'Economics'
  },
  {
    id: 2,
    title: '10 Air Fryer Indian Recipes',
    readTime: '8 min',
    category: 'Recipes'
  },
  {
    id: 3,
    title: 'ICMR Guidelines Explained',
    readTime: '6 min',
    category: 'Health'
  }
];

export function MobileEducation({ language }: MobileEducationProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white text-xl">Learn</h1>
            <p className="text-blue-100 text-xs">Educational modules & resources</p>
          </div>
        </div>

        {/* Learning Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <p className="text-2xl text-white mb-1">1/3</p>
            <p className="text-blue-100 text-xs">Completed</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <p className="text-2xl text-white mb-1">3.5h</p>
            <p className="text-blue-100 text-xs">This Month</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Award className="w-5 h-5 text-yellow-300" />
              <p className="text-2xl text-white">2</p>
            </div>
            <p className="text-blue-100 text-xs">Certificates</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Featured Course */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 text-white shadow-lg overflow-hidden">
            <CardContent className="p-4">
              <Badge className="bg-white/20 text-white mb-3">Featured Course</Badge>
              <h3 className="text-white mb-2">Atmanirbhar Bharat: Oil Independence</h3>
              <p className="text-purple-100 text-sm mb-4">
                Special curriculum aligned with national health goals
              </p>
              <div className="flex items-center gap-3 text-sm text-purple-100 mb-4">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  10 modules
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  4 hours
                </span>
              </div>
              <Button className="w-full bg-white text-purple-600 hover:bg-purple-50">
                Start Learning
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* My Courses */}
        <div>
          <h2 className="text-gray-800 mb-3">My Courses</h2>
          <div className="space-y-3">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-gray-800 text-sm mb-1">{course.title}</h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">{course.level}</Badge>
                          {course.progress === 100 && (
                            <Badge className="bg-green-100 text-green-700 text-xs">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                      <span>{course.modules} modules</span>
                      <span>{course.duration}</span>
                      <span>{course.language}</span>
                    </div>

                    {course.progress > 0 && course.progress < 100 && (
                      <div className="space-y-1 mb-3">
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <span>{course.completed}/{course.modules} completed</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    <Button
                      variant={course.progress === 100 ? 'outline' : 'default'}
                      size="sm"
                      className={`w-full ${course.progress === 100 ? '' : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                      {course.progress === 0 ? (
                        <>
                          <PlayCircle className="w-4 h-4 mr-2" />
                          Start Course
                        </>
                      ) : course.progress === 100 ? (
                        <>
                          <Award className="w-4 h-4 mr-2" />
                          Download Certificate
                        </>
                      ) : (
                        'Continue Learning'
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Video Library */}
        <div>
          <h2 className="text-gray-800 mb-3">Popular Videos</h2>
          <div className="space-y-3">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-md overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-20 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center flex-shrink-0 relative">
                      <PlayCircle className="w-10 h-10 text-white" />
                      <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <div className="flex-1 py-2 pr-3">
                      <h4 className="text-sm text-gray-800 mb-1">{video.title}</h4>
                      <p className="text-xs text-gray-600">{video.views} views</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div>
          <h2 className="text-gray-800 mb-3">Recommended Reading</h2>
          <div className="space-y-3">
            {articles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">{article.category}</Badge>
                          <span className="text-xs text-gray-600 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </span>
                        </div>
                        <h4 className="text-sm text-gray-800 mb-2">{article.title}</h4>
                        <Button variant="link" size="sm" className="p-0 h-auto text-blue-600">
                          Read Article →
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Community Programs */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 shadow-md">
          <CardContent className="p-4">
            <h3 className="text-gray-800 mb-3">Community Programs</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-lg">
                <h4 className="text-sm text-green-900 mb-1">Mid-Day Meal Program</h4>
                <p className="text-xs text-green-700 mb-2">For school kitchens nationwide</p>
                <Button variant="outline" size="sm">Learn More</Button>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <h4 className="text-sm text-orange-900 mb-1">Community Workshops</h4>
                <p className="text-xs text-orange-700 mb-2">Free offline workshops near you</p>
                <Button variant="outline" size="sm">Find Workshops</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
