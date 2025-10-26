import { useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { MobileApp } from './components/mobile/MobileApp';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  if (showOnboarding) {
    return (
      <>
        <Onboarding
          onComplete={() => setShowOnboarding(false)}
          onLanguageSelect={setSelectedLanguage}
        />
        <Toaster />
      </>
    );
  }

  return (
    <>
      <MobileApp language={selectedLanguage} />
      <Toaster />
    </>
  );
}
