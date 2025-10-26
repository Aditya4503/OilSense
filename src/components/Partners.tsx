import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { CheckCircle2, MapPin, Star, Search, Award, Shield, TrendingDown } from 'lucide-react';
import { useState } from 'react';

const partners = [
  {
    id: 1,
    name: 'Green Leaf Restaurant',
    category: 'Restaurant',
    location: 'Mumbai, Maharashtra',
    rating: 4.8,
    avgOilReduction: 65,
    certified: true,
    verifiedDate: 'Jan 2025',
    specialties: ['North Indian', 'Chinese'],
    certLevel: 'Gold'
  },
  {
    id: 2,
    name: 'Healthy Bites Cafe',
    category: 'Cafe',
    location: 'Delhi, NCR',
    rating: 4.6,
    avgOilReduction: 72,
    certified: true,
    verifiedDate: 'Feb 2025',
    specialties: ['Continental', 'Healthy Bowls'],
    certLevel: 'Platinum'
  },
  {
    id: 3,
    name: 'Campus Canteen - IIT Mumbai',
    category: 'Institutional',
    location: 'Mumbai, Maharashtra',
    rating: 4.4,
    avgOilReduction: 58,
    certified: true,
    verifiedDate: 'Dec 2024',
    specialties: ['Indian Thali', 'Snacks'],
    certLevel: 'Silver'
  },
  {
    id: 4,
    name: 'Wellness Kitchen',
    category: 'Cloud Kitchen',
    location: 'Bangalore, Karnataka',
    rating: 4.9,
    avgOilReduction: 80,
    certified: true,
    verifiedDate: 'Mar 2025',
    specialties: ['Salads', 'Grilled Items'],
    certLevel: 'Platinum'
  },
  {
    id: 5,
    name: 'Annapurna Hospital Cafeteria',
    category: 'Hospital',
    location: 'Hyderabad, Telangana',
    rating: 4.5,
    avgOilReduction: 68,
    certified: true,
    verifiedDate: 'Jan 2025',
    specialties: ['Therapeutic Meals', 'Patient Diet'],
    certLevel: 'Gold'
  },
  {
    id: 6,
    name: 'Tech Park Food Court',
    category: 'Corporate',
    location: 'Pune, Maharashtra',
    rating: 4.3,
    avgOilReduction: 55,
    certified: true,
    verifiedDate: 'Feb 2025',
    specialties: ['Multi-Cuisine', 'Quick Meals'],
    certLevel: 'Silver'
  }
];

const certificationLevels = [
  {
    level: 'Platinum',
    color: 'from-purple-500 to-purple-600',
    textColor: 'text-purple-700',
    bgColor: 'bg-purple-50',
    criteria: '70%+ oil reduction',
    benefits: ['Premium listing', 'Marketing support', 'API integration']
  },
  {
    level: 'Gold',
    color: 'from-yellow-400 to-yellow-500',
    textColor: 'text-yellow-700',
    bgColor: 'bg-yellow-50',
    criteria: '60-70% oil reduction',
    benefits: ['Featured listing', 'Digital badge', 'Analytics access']
  },
  {
    level: 'Silver',
    color: 'from-gray-400 to-gray-500',
    textColor: 'text-gray-700',
    bgColor: 'bg-gray-50',
    criteria: '50-60% oil reduction',
    benefits: ['Basic listing', 'Digital badge', 'Monthly reports']
  }
];

export function Partners() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPartners = partners.filter(partner => {
    const matchesSearch = partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partner.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || partner.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Program Overview */}
      <Card className="bg-gradient-to-r from-green-500 to-emerald-600 border-0 text-white">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1">Healthy Kitchen Certification Program</h3>
              <p className="text-green-50 text-sm mb-4">
                Join India's first nationwide program certifying restaurants, canteens, and food establishments committed to reducing oil consumption. Get verified, gain customer trust, and contribute to national health goals.
              </p>
              <Button className="bg-white text-green-600 hover:bg-green-50">
                Apply for Certification
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600 mb-1">Certified Partners</p>
            <p className="text-green-600">1,247</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600 mb-1">Cities Covered</p>
            <p className="text-blue-600">156</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600 mb-1">Meals Served</p>
            <p className="text-purple-600">3.2M+</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600 mb-1">Oil Saved</p>
            <p className="text-orange-600">45,600 kg</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All
              </Button>
              <Button
                variant={selectedCategory === 'Restaurant' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('Restaurant')}
              >
                Restaurants
              </Button>
              <Button
                variant={selectedCategory === 'Institutional' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('Institutional')}
              >
                Institutions
              </Button>
              <Button
                variant={selectedCategory === 'Corporate' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('Corporate')}
              >
                Corporate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Certified Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPartners.map((partner) => (
          <Card key={partner.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div
                  className={`px-3 py-1 rounded-lg bg-gradient-to-r ${
                    partner.certLevel === 'Platinum'
                      ? 'from-purple-500 to-purple-600'
                      : partner.certLevel === 'Gold'
                      ? 'from-yellow-400 to-yellow-500'
                      : 'from-gray-400 to-gray-500'
                  } text-white text-xs flex items-center gap-1`}
                >
                  <Shield className="w-3 h-3" />
                  {partner.certLevel}
                </div>
                <Badge className="bg-green-100 text-green-700">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
              <CardTitle className="text-lg">{partner.name}</CardTitle>
              <CardDescription>
                <div className="flex items-center gap-1 text-gray-600">
                  <MapPin className="w-3 h-3" />
                  {partner.location}
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm">{partner.rating}</span>
                </div>
                <Badge variant="outline" className="text-xs">{partner.category}</Badge>
              </div>

              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-green-700">Oil Reduction</span>
                  <span className="text-sm text-green-600">{partner.avgOilReduction}%</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingDown className="w-3 h-3" />
                  <span>Certified {partner.verifiedDate}</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-600 mb-2">Specialties:</p>
                <div className="flex flex-wrap gap-1">
                  {partner.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="w-full">
                View Menu & Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Certification Levels */}
      <Card>
        <CardHeader>
          <CardTitle>Certification Levels</CardTitle>
          <CardDescription>Understanding the Healthy Kitchen certification tiers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certificationLevels.map((cert) => (
              <div key={cert.level} className={`p-5 ${cert.bgColor} rounded-lg border-2 border-transparent hover:border-gray-300 transition-colors`}>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r ${cert.color} text-white text-sm mb-3`}>
                  <Shield className="w-4 h-4" />
                  {cert.level}
                </div>
                <p className={`text-sm mb-3 ${cert.textColor}`}>{cert.criteria}</p>
                <div className="space-y-2">
                  <p className="text-xs text-gray-600">Benefits:</p>
                  <ul className="space-y-1">
                    {cert.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-xs text-gray-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Integration for Food Delivery Apps</CardTitle>
          <CardDescription>API access for displaying Healthy Kitchen labels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3">For Restaurants & Platforms</h4>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Display verified "Healthy Kitchen" badges on your menu</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Show oil content per dish with blockchain verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Access real-time certification status via API</span>
                </li>
              </ul>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Get API Access
              </Button>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg text-green-400 text-sm font-mono overflow-x-auto">
              <pre>{`// Example API Response
{
  "partner_id": "OIL_1247",
  "name": "Green Leaf Restaurant",
  "certified": true,
  "level": "Gold",
  "oil_reduction": 65,
  "verified_date": "2025-01-15",
  "blockchain_hash": "0x7f3b..."
}`}</pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
