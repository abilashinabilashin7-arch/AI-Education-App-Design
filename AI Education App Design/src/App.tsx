import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Onboarding } from './components/Onboarding';
import { LoginSignup } from './components/LoginSignup';
import { Assessment } from './components/Assessment';
import { ResultsPage } from './components/ResultsPage';
import { CurriculumPage } from './components/CurriculumPage';
import { DailyLesson } from './components/DailyLesson';
import { ChatPage } from './components/ChatPage';
import { ProfilePage } from './components/ProfilePage';
import { Navigation } from './components/Navigation';

export type Screen = 
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'assessment'
  | 'results'
  | 'curriculum'
  | 'daily-lesson'
  | 'chat'
  | 'profile';

export interface AssessmentData {
  knowledgeScore: number;
  learningStyle: string;
  subject: string;
  difficulty: string;
  strengths: string[];
  weakAreas: string[];
}

export interface UserProgress {
  completedDays: number[];
  currentDay: number;
  weeklyScores: number[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    completedDays: [],
    currentDay: 1,
    weeklyScores: [65, 72, 78, 85]
  });

  useEffect(() => {
    // Show splash screen for 2.5 seconds
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    if (assessmentData) {
      setCurrentScreen('curriculum');
    } else {
      setCurrentScreen('assessment');
    }
  };

  const handleAssessmentComplete = (data: AssessmentData) => {
    setAssessmentData(data);
    setCurrentScreen('results');
  };

  const handleGeneratePlan = () => {
    setCurrentScreen('curriculum');
  };

  const handleDayComplete = (day: number) => {
    setUserProgress(prev => ({
      ...prev,
      completedDays: [...prev.completedDays, day],
      currentDay: Math.min(day + 1, 30)
    }));
  };

  const showNavigation = isAuthenticated && !['splash', 'onboarding', 'login', 'assessment', 'results'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50">
      {currentScreen === 'splash' && <SplashScreen />}
      
      {currentScreen === 'onboarding' && (
        <Onboarding onComplete={() => setCurrentScreen('login')} />
      )}
      
      {currentScreen === 'login' && (
        <LoginSignup onLogin={handleLogin} />
      )}
      
      {currentScreen === 'assessment' && (
        <Assessment onComplete={handleAssessmentComplete} />
      )}
      
      {currentScreen === 'results' && assessmentData && (
        <ResultsPage 
          data={assessmentData}
          onGeneratePlan={handleGeneratePlan}
        />
      )}
      
      {currentScreen === 'curriculum' && assessmentData && (
        <CurriculumPage 
          subject={assessmentData.subject}
          currentDay={userProgress.currentDay}
          completedDays={userProgress.completedDays}
          onStartDay={(day) => setCurrentScreen('daily-lesson')}
          onRegeneratePlan={() => setCurrentScreen('assessment')}
        />
      )}
      
      {currentScreen === 'daily-lesson' && assessmentData && (
        <DailyLesson 
          day={userProgress.currentDay}
          subject={assessmentData.subject}
          onComplete={() => {
            handleDayComplete(userProgress.currentDay);
            setCurrentScreen('curriculum');
          }}
          onOpenChat={() => setCurrentScreen('chat')}
        />
      )}
      
      {currentScreen === 'chat' && assessmentData && (
        <ChatPage 
          subject={assessmentData.subject}
          onBack={() => setCurrentScreen('daily-lesson')}
        />
      )}
      
      {currentScreen === 'profile' && (
        <ProfilePage 
          progress={userProgress}
          assessmentData={assessmentData}
        />
      )}

      {showNavigation && (
        <Navigation 
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
        />
      )}
    </div>
  );
}
