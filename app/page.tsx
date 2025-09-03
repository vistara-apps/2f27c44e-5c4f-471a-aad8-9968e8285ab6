'use client';

import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MainStudio } from './components/MainStudio';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'welcome' | 'studio'>('welcome');
  const [currentProject, setCurrentProject] = useState<any>(null);

  const handleStartRemixing = (project?: any) => {
    setCurrentProject(project);
    setCurrentView('studio');
  };

  const handleBackToWelcome = () => {
    setCurrentView('welcome');
    setCurrentProject(null);
  };

  return (
    <AppShell>
      {currentView === 'welcome' ? (
        <WelcomeScreen onStartRemixing={handleStartRemixing} />
      ) : (
        <MainStudio 
          project={currentProject} 
          onBack={handleBackToWelcome}
        />
      )}
    </AppShell>
  );
}
