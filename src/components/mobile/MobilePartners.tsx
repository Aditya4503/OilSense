import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Store, Search, MapPin, Star, CheckCircle2, Shield, TrendingDown, Award, FileCheck, Calendar, Hash } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface MobilePartnersProps {
  language: string;
}

const partners = [
  {
    id: 1,
    name: 'Green Leaf Restaurant',
    category: 'Restaurant',
    location: 'Mumbai, Maharashtra',
    rating: 4.8,
    avgOilReduction: 65,
    certLevel: 'Gold',
    distance: '1.2 km',
    gradient: 'from-yellow-400 to-yellow-500'
  },
  {
    id: 2,
    name: 'Healthy Bites Cafe',
    category: 'Cafe',
    location: 'Nearby',
    rating: 4.6,
    avgOilReduction: 72,
    certLevel: 'Platinum',
    distance: '0.8 km',
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    id: 3,
    name: 'Campus Canteen',
    category: 'Institutional',
    location: 'IIT Campus',
    rating: 4.4,
    avgOilReduction: 58,
    certLevel: 'Silver',
    distance: '2.5 km',
    gradient: 'from-gray-400 to-gray-500'
  },
  {
    id: 4,
    name: 'Wellness Kitchen',
    category: 'Cloud Kitchen',
    location: 'Delivers to you',
    rating: 4.9,
    avgOilReduction: 80,
    certLevel: 'Platinum',
    distance: 'Delivery',
    gradient: 'from-purple-500 to-purple-600'
  }
];

export function MobilePartners({ language }: MobilePartnersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<typeof partners[0] | null>(null);

  const filteredPartners = partners.filter(partner =>
    partner.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Store className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white text-xl">Healthy Kitchen Partners</h1>
            <p className="text-green-100 text-xs">Blockchain-verified certification</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-300" />
          <Input
            placeholder="Search restaurants, cafes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-green-200 backdrop-blur-md"
          />
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Certification Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-r from-blue-500 to-cyan-600 border-0 text-white shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-1">Healthy Kitchen Certification</h3>
                  <p className="text-blue-100 text-sm">
                    All listed partners are verified and committed to reducing oil consumption
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center p-3 bg-white rounded-xl shadow-sm">
            <p className="text-lg text-green-600 mb-1">1,247</p>
            <p className="text-xs text-gray-600">Partners</p>
          </div>
          <div className="text-center p-3 bg-white rounded-xl shadow-sm">
            <p className="text-lg text-blue-600 mb-1">156</p>
            <p className="text-xs text-gray-600">Cities</p>
          </div>
          <div className="text-center p-3 bg-white rounded-xl shadow-sm">
            <p className="text-lg text-purple-600 mb-1">3.2M+</p>
            <p className="text-xs text-gray-600">Meals</p>
          </div>
          <div className="text-center p-3 bg-white rounded-xl shadow-sm">
            <p className="text-lg text-orange-600 mb-1">45T</p>
            <p className="text-xs text-gray-600">Oil Saved</p>
          </div>
        </div>

        {/* Partners List */}
        <div>
          <h2 className="text-gray-800 mb-3">Nearby Partners</h2>
          <div className="space-y-3">
            {filteredPartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-lg overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${partner.gradient}`}></div>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${partner.gradient} flex items-center justify-center flex-shrink-0`}>
                        <Store className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="text-gray-800 text-sm">{partner.name}</h3>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-3 h-3 text-gray-500" />
                          <p className="text-xs text-gray-600">{partner.location}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="text-xs text-gray-700">{partner.rating}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">{partner.category}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg mb-3">
                      <div className={`px-2 py-1 rounded bg-gradient-to-r ${partner.gradient} text-white text-xs flex items-center gap-1`}>
                        <Shield className="w-3 h-3" />
                        {partner.certLevel}
                      </div>
                      <div className="flex-1 flex items-center gap-1 text-xs text-green-700">
                        <TrendingDown className="w-3 h-3" />
                        <span>{partner.avgOilReduction}% less oil</span>
                      </div>
                      <span className="text-xs text-gray-600">{partner.distance}</span>
                    </div>

                    {/* USP #2: Blockchain Verification */}
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={() => setSelectedPartner(partner)}
                          >
                            <Shield className="w-4 h-4 mr-1" />
                            Verify
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-sm">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Shield className="w-5 h-5 text-green-600" />
                              Blockchain Verification
                            </DialogTitle>
                            <DialogDescription>
                              View the blockchain-verified certification details for this partner
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="flex items-center justify-center">
                              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle2 className="w-12 h-12 text-green-600" />
                              </div>
                            </div>
                            
                            <div className="text-center">
                              <h3 className="text-lg text-gray-800 mb-1">{partner.name}</h3>
                              <Badge className={`bg-gradient-to-r ${partner.gradient} text-white`}>
                                {partner.certLevel} Certified
                              </Badge>
                            </div>

                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-start gap-2">
                                  <FileCheck className="w-4 h-4 text-gray-600 mt-0.5" />
                                  <div className="flex-1">
                                    <p className="text-xs text-gray-600">Certificate ID</p>
                                    <p className="text-sm text-gray-800 font-mono">HK-{partner.id}2025-{partner.certLevel.toUpperCase()}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-start gap-2">
                                  <Calendar className="w-4 h-4 text-gray-600 mt-0.5" />
                                  <div className="flex-1">
                                    <p className="text-xs text-gray-600">Valid Until</p>
                                    <p className="text-sm text-gray-800">December 31, 2025</p>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-start gap-2">
                                  <Hash className="w-4 h-4 text-gray-600 mt-0.5" />
                                  <div className="flex-1">
                                    <p className="text-xs text-gray-600">Blockchain Hash</p>
                                    <p className="text-xs text-gray-800 font-mono break-all">
                                      0x7f9c...{partner.id}a8b
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                                <div className="flex items-center gap-2">
                                  <Shield className="w-5 h-5 text-green-600" />
                                  <div className="flex-1">
                                    <p className="text-sm text-green-900">Verified by SwasthTel</p>
                                    <p className="text-xs text-green-700">Tamper-proof certification</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <Button 
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => {
                                toast.success('Certificate details copied to clipboard');
                              }}
                            >
                              Copy Certificate Details
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                        Order Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certification Levels */}
        <div>
          <h2 className="text-gray-800 mb-3">Certification Levels</h2>
          <div className="space-y-2">
            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className="px-2 py-1 rounded bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Platinum
                  </div>
                  <p className="text-sm text-purple-900 flex-1">70%+ oil reduction</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className="px-2 py-1 rounded bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Gold
                  </div>
                  <p className="text-sm text-yellow-900 flex-1">60-70% oil reduction</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className="px-2 py-1 rounded bg-gradient-to-r from-gray-400 to-gray-500 text-white text-xs flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Silver
                  </div>
                  <p className="text-sm text-gray-900 flex-1">50-60% oil reduction</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Apply for Certification */}
        <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-green-200 shadow-md">
          <CardContent className="p-4 text-center">
            <Store className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-gray-800 mb-2">Are you a restaurant owner?</h3>
            <p className="text-sm text-gray-700 mb-4">
              Apply for Healthy Kitchen certification and join India's health revolution
            </p>
            <Button className="w-full bg-green-600 hover:bg-green-700">
              Apply for Certification
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
