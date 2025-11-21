import { Brain, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { AssessmentData } from '../App';

interface ResultsPageProps {
  data: AssessmentData;
  onGeneratePlan: () => void;
}

export function ResultsPage({ data, onGeneratePlan }: ResultsPageProps) {
  return (
    <div className="min-h-screen p-6 pt-12 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-4 mb-4">
            <Brain className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Assessment Complete!</h1>
          <p className="text-gray-600">Here's your personalized learning profile</p>
        </div>

        {/* Knowledge Score */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Knowledge Score</h2>
            <span className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {data.knowledgeScore}%
            </span>
          </div>
          <Progress value={data.knowledgeScore} className="h-3 mb-3" />
          <p className="text-sm text-gray-600">
            {data.knowledgeScore >= 80 && 'Excellent! You have a strong foundation.'}
            {data.knowledgeScore >= 60 && data.knowledgeScore < 80 && 'Good! You have a solid understanding.'}
            {data.knowledgeScore >= 40 && data.knowledgeScore < 60 && 'Fair. We\'ll help you build a stronger foundation.'}
            {data.knowledgeScore < 40 && 'We\'ll start with the fundamentals and build up from there.'}
          </p>
        </div>

        {/* Learning Style */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 rounded-lg p-2">
              <Brain className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-gray-900">Learning Style</h3>
              <p className="text-gray-600">{data.learningStyle} Learner</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Your personalized plan will focus on {data.learningStyle.toLowerCase()} learning methods to maximize retention and understanding.
          </p>
        </div>

        {/* Subject & Difficulty */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <p className="text-sm text-gray-500 mb-1">Subject Focus</p>
            <p className="text-gray-900">{data.subject}</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <p className="text-sm text-gray-500 mb-1">Difficulty</p>
            <p className="text-gray-900">{data.difficulty}</p>
          </div>
        </div>

        {/* Strengths */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-900">Your Strengths</h3>
          </div>
          <div className="space-y-2">
            {data.strengths.map((strength, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">{strength}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Areas */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            <h3 className="text-gray-900">Areas to Improve</h3>
          </div>
          <div className="space-y-2">
            {data.weakAreas.map((area, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Generate Plan Button */}
        <Button
          onClick={onGeneratePlan}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Generate My Personalized Plan
        </Button>
      </div>
    </div>
  );
}
