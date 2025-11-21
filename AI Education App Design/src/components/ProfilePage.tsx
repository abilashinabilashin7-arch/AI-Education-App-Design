import { User, TrendingUp, Calendar, Award, Target, BookOpen } from 'lucide-react';
import { Progress } from './ui/progress';
import { AssessmentData, UserProgress } from '../App';

interface ProfilePageProps {
  progress: UserProgress;
  assessmentData: AssessmentData | null;
}

export function ProfilePage({ progress, assessmentData }: ProfilePageProps) {
  const weeklyData = progress.weeklyScores;
  const maxScore = Math.max(...weeklyData);
  const completionRate = (progress.completedDays.length / 30) * 100;
  const streak = Math.min(progress.completedDays.length, 7);

  return (
    <div className="min-h-screen p-6 pt-12 pb-32">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-gray-900 mb-1">Daily Goals</h1>
              <p className="text-gray-600">Learning {assessmentData?.subject || 'Mathematics'}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Days Active</p>
              <p className="text-blue-600">{progress.completedDays.length}</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Target className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Current Day</p>
              <p className="text-purple-600">{progress.currentDay}/30</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <Award className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Streak</p>
              <p className="text-green-600">{streak} days</p>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-gray-900 mb-4">Overall Progress</h2>
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Completion</span>
              <span className="text-purple-600">{completionRate.toFixed(0)}%</span>
            </div>
            <Progress value={completionRate} className="h-3" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Lessons Completed</p>
              <p className="text-gray-900">{progress.completedDays.length} / 30</p>
            </div>
            <div>
              <p className="text-gray-500">Remaining</p>
              <p className="text-gray-900">{30 - progress.completedDays.length} days</p>
            </div>
          </div>
        </div>

        {/* Weekly Improvement Graph */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h2 className="text-gray-900">Weekly Improvement</h2>
          </div>
          
          <div className="h-48 flex items-end justify-between gap-2">
            {weeklyData.map((score, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '100%' }}>
                  <div
                    className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-purple-600 rounded-t-lg transition-all duration-500"
                    style={{ height: `${(score / maxScore) * 100}%` }}
                  ></div>
                  <div className="absolute -top-6 left-0 right-0 text-center text-sm text-gray-900">
                    {score}%
                  </div>
                </div>
                <span className="text-xs text-gray-500">Week {index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Profile */}
        {assessmentData && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-6 h-6 text-purple-600" />
              <h2 className="text-gray-900">Learning Profile</h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Learning Style</p>
                <p className="text-gray-900">{assessmentData.learningStyle}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Subject Focus</p>
                <p className="text-gray-900">{assessmentData.subject}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Difficulty Level</p>
                <p className="text-gray-900">{assessmentData.difficulty}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Initial Assessment Score</p>
                <div className="flex items-center gap-3">
                  <Progress value={assessmentData.knowledgeScore} className="flex-1 h-2" />
                  <span className="text-purple-600">{assessmentData.knowledgeScore}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Completed Topics */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-gray-900 mb-4">Completed Topics</h2>
          
          {progress.completedDays.length > 0 ? (
            <div className="space-y-2">
              {progress.completedDays.slice(-5).reverse().map((day) => (
                <div key={day} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
                    {day}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">Day {day} - Topic Completed</p>
                    <p className="text-sm text-gray-500">Completed successfully</p>
                  </div>
                  <Award className="w-5 h-5 text-green-600" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No topics completed yet</p>
              <p className="text-sm">Start your learning journey today!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}