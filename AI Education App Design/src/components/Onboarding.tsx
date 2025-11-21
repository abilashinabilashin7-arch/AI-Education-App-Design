import { useState } from 'react';
import { Brain, Calendar, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: Brain,
      title: 'AI Assessment',
      description: 'We analyze your current knowledge level and learning style to create the perfect starting point for your journey.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Calendar,
      title: 'Personalized 30-Day Plan',
      description: 'Get a customized learning pathway designed specifically for you, with daily lessons and practice problems.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Adaptive Learning',
      description: 'Your plan adapts daily based on your progress. We adjust difficulty and pace to optimize your learning.',
      color: 'from-pink-500 to-blue-500'
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 pt-12 pb-8">
      <div className="w-full max-w-md">
        <button
          onClick={handleSkip}
          className="ml-auto block text-gray-500 hover:text-gray-700 transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md">
        <div className={`bg-gradient-to-br ${slides[currentSlide].color} rounded-3xl p-12 mb-8 shadow-xl`}>
          <CurrentIcon className="w-24 h-24 text-white mx-auto" strokeWidth={1.5} />
        </div>

        <h2 className="text-center mb-4 text-gray-900">
          {slides[currentSlide].title}
        </h2>

        <p className="text-center text-gray-600 px-6 max-w-md">
          {slides[currentSlide].description}
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-gradient-to-r from-blue-600 to-purple-600' 
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <Button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl"
        >
          {currentSlide < slides.length - 1 ? 'Next' : 'Get Started'}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
