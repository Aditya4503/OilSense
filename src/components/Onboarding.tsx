import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronRight, Droplets, TrendingDown, Users, Languages, CheckCircle2, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from 'figma:asset/331f9c8f150502ce6868fb7f08c8da64fffac285.png';

interface OnboardingProps {
  onComplete: () => void;
  onLanguageSelect: (lang: string) => void;
}

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
];

export function Onboarding({ onComplete, onLanguageSelect }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleLanguageSelect = (code: string) => {
    setSelectedLanguage(code);
    onLanguageSelect(code);
  };

  const screens = [
    // Language Selection
    {
      content: (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 p-6">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="inline-block mb-4">
                <Droplets className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-white mb-2">OilSense</h1>
              <p className="text-green-100">Choose your language</p>
              <p className="text-green-100 text-sm">अपनी भाषा चुनें</p>
            </div>

            <div className="space-y-3 mb-8">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
                    selectedLanguage === lang.code
                      ? 'bg-white text-green-700 shadow-lg scale-105'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <div className="text-left">
                    <p className="font-medium">{lang.name}</p>
                    <p className="text-sm opacity-80">{lang.nativeName}</p>
                  </div>
                  {selectedLanguage === lang.code && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                </button>
              ))}
            </div>

            <Button
              onClick={() => setStep(1)}
              className="w-full bg-white text-green-700 hover:bg-green-50"
              size="lg"
            >
              Continue
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      ),
    },
    // Screen 1: Welcome
    {
      content: (
        <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 p-6 text-white">
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="mb-8"
            >
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl">
                <Droplets className="w-16 h-16 text-white" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-white mb-4">Welcome to OilSense</h1>
              <div className="space-y-2 mb-6">
                <p className="text-2xl">SAVE MONEY.</p>
                <p className="text-2xl">SAVE HEALTH.</p>
                <p className="text-2xl">SAVE INDIA.</p>
              </div>
              <p className="text-green-100 max-w-sm mx-auto">
                Join thousands of Indians in reducing oil consumption and improving health
              </p>
            </motion.div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-8 h-1 bg-white rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
            </div>
            <Button
              onClick={() => setStep(2)}
              className="w-full bg-white text-green-700 hover:bg-green-50"
              size="lg"
            >
              Get Started
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      ),
    },
    // Screen 2: Track Your Usage
    {
      content: (
        <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-6 text-white">
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="mb-8"
            >
              <div className="relative">
                <svg className="w-48 h-48" viewBox="0 0 200 200">
                  <circle
                    className="text-white/20"
                    strokeWidth="16"
                    stroke="currentColor"
                    fill="transparent"
                    r="80"
                    cx="100"
                    cy="100"
                  />
                  <circle
                    className="text-white"
                    strokeWidth="16"
                    strokeDasharray={2 * Math.PI * 80}
                    strokeDashoffset={2 * Math.PI * 80 * 0.35}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="80"
                    cx="100"
                    cy="100"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <TrendingDown className="w-16 h-16 text-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-white mb-4">Track Your Oil Usage</h2>
              <p className="text-blue-100 max-w-sm mx-auto mb-6">
                Log your daily consumption manually or connect IoT-enabled Smart Kitchen Trackers for automatic tracking
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm">Real-time, verifiable tracking</span>
              </div>
            </motion.div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-8 h-1 bg-white rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
            </div>
            <Button
              onClick={() => setStep(3)}
              className="w-full bg-white text-blue-700 hover:bg-blue-50"
              size="lg"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      ),
    },
    // Screen 3: AI Recommendations
    {
      content: (
        <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 p-6 text-white">
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="mb-8"
            >
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl">
                <ChefHat className="w-16 h-16 text-white" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-white mb-4">Smart Recipe Optimizer</h2>
              <p className="text-orange-100 max-w-sm mx-auto mb-6">
                Get AI-powered recommendations for healthier, lower-oil recipes based on your favorite dishes
              </p>
              <div className="space-y-3 max-w-xs mx-auto">
                <div className="flex items-center gap-3 px-4 py-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm text-left">Air-fry instead of deep-fry</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm text-left">Reduce oil by 70% without losing taste</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-8 h-1 bg-white rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
            </div>
            <Button
              onClick={() => setStep(4)}
              className="w-full bg-white text-orange-700 hover:bg-orange-50"
              size="lg"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      ),
    },
    // Screen 4: Community
    {
      content: (
        <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 p-6 text-white">
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="mb-8"
            >
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl">
                <Users className="w-16 h-16 text-white" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-white mb-4">Join the Community</h2>
              <p className="text-purple-100 max-w-sm mx-auto mb-6">
                Participate in challenges, earn rewards, and contribute to India's health revolution
              </p>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-xs mx-auto">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-3xl mb-1">45K+</p>
                    <p className="text-xs text-purple-100">Members</p>
                  </div>
                  <div>
                    <p className="text-3xl mb-1">2.8M</p>
                    <p className="text-xs text-purple-100">KG Saved</p>
                  </div>
                  <div>
                    <p className="text-3xl mb-1">18%</p>
                    <p className="text-xs text-purple-100">Avg. Drop</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-2 h-1 bg-white/40 rounded-full"></div>
              <div className="w-8 h-1 bg-white rounded-full"></div>
            </div>
            <Button
              onClick={onComplete}
              className="w-full bg-white text-purple-700 hover:bg-purple-50"
              size="lg"
            >
              Start Your Journey
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-md mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          {screens[step].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
