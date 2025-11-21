import { Calendar, PlayCircle, CheckCircle2, Circle, RotateCcw, Video, FileText, FlaskConical } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface CurriculumPageProps {
  subject: string;
  currentDay: number;
  completedDays: number[];
  onStartDay: (day: number) => void;
  onRegeneratePlan: () => void;
}

const generateCurriculum = (subject: string) => {
  const topics = subject === 'Calculus' 
    ? [
        'Limits and Continuity', 'Derivatives Basics', 'Chain Rule', 'Product Rule',
        'Quotient Rule', 'Implicit Differentiation', 'Related Rates', 'Optimization',
        'Integration Basics', 'U-Substitution', 'Integration by Parts', 'Partial Fractions',
        'Area Under Curves', 'Volume of Revolution', 'Arc Length', 'Surface Area',
        'Sequences', 'Series', 'Convergence Tests', 'Power Series',
        'Taylor Series', 'Parametric Equations', 'Polar Coordinates', 'Multivariable Intro',
        'Partial Derivatives', 'Multiple Integrals', 'Vector Fields', 'Line Integrals',
        'Green\'s Theorem', 'Final Review'
      ]
    : subject === 'Thermodynamics'
    ? [
        'Temperature & Pressure', 'Ideal Gas Law', 'Kinetic Theory', 'Heat Transfer',
        'First Law Intro', 'Work & Energy', 'Internal Energy', 'Enthalpy',
        'Heat Capacity', 'Phase Changes', 'Second Law Intro', 'Entropy',
        'Carnot Cycle', 'Heat Engines', 'Refrigerators', 'Thermodynamic Cycles',
        'Maxwell Relations', 'Gibbs Free Energy', 'Chemical Potential', 'Phase Equilibria',
        'Reaction Equilibrium', 'Statistical Mechanics Intro', 'Partition Functions', 'Boltzmann Distribution',
        'Quantum Statistics', 'Real Gases', 'Van der Waals', 'Applications',
        'Advanced Topics', 'Final Review'
      ]
    : [
        'Fundamentals', 'Basic Concepts', 'Core Theory', 'Applications',
        'Problem Solving', 'Advanced Theory', 'Practice', 'Review',
        'Week 2 Start', 'New Concepts', 'Integration', 'Synthesis',
        'Deep Dive', 'Analysis', 'Comparison', 'Week 2 Review',
        'Week 3 Start', 'Advanced Topics', 'Complex Problems', 'Case Studies',
        'Real Applications', 'Integration', 'Synthesis', 'Week 3 Review',
        'Week 4 Start', 'Mastery', 'Advanced Practice', 'Comprehensive Review',
        'Mock Tests', 'Final Review'
      ];

  return topics.map((topic, index) => ({
    day: index + 1,
    topic,
    resources: [
      { type: 'video', title: `${topic} Explained`, duration: '15 min' },
      { type: 'article', title: `Understanding ${topic}`, duration: '10 min' },
      { type: 'simulation', title: `Interactive ${topic}`, duration: '8 min' }
    ],
    problems: 5,
    estimatedTime: '45 min'
  }));
};

export function CurriculumPage({ subject, currentDay, completedDays, onStartDay, onRegeneratePlan }: CurriculumPageProps) {
  const curriculum = generateCurriculum(subject);
  const completionPercentage = (completedDays.length / 30) * 100;

  return (
    <div className="min-h-screen p-6 pt-12 pb-32">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Your 30-Day Journey</h1>
          <p className="text-gray-600">{subject} Learning Path</p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-700">Overall Progress</span>
            <span className="text-purple-600">{completedDays.length}/30 days</span>
          </div>
          <Progress value={completionPercentage} className="h-3 mb-4" />
          <div className="flex gap-4">
            <div className="flex-1 text-center p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-green-600">{completedDays.length}</p>
            </div>
            <div className="flex-1 text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Current</p>
              <p className="text-blue-600">Day {currentDay}</p>
            </div>
            <div className="flex-1 text-center p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Remaining</p>
              <p className="text-purple-600">{30 - completedDays.length}</p>
            </div>
          </div>
        </div>

        {/* Regenerate Button */}
        <Button
          onClick={onRegeneratePlan}
          variant="outline"
          className="w-full mb-6 py-5 rounded-xl border-2"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Regenerate Plan Based on Progress
        </Button>

        {/* Timeline */}
        <div className="space-y-4">
          {curriculum.map((day) => {
            const isCompleted = completedDays.includes(day.day);
            const isCurrent = day.day === currentDay;
            const isLocked = day.day > currentDay;

            return (
              <div
                key={day.day}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all ${
                  isCurrent ? 'ring-2 ring-purple-600' : ''
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Day Indicator */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      isCompleted ? 'bg-green-100' : isCurrent ? 'bg-purple-100' : 'bg-gray-100'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      ) : isCurrent ? (
                        <PlayCircle className="w-6 h-6 text-purple-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-500">Day {day.day}</span>
                        {isCurrent && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-600 text-xs rounded-full">
                            Current
                          </span>
                        )}
                        {isCompleted && (
                          <span className="px-2 py-1 bg-green-100 text-green-600 text-xs rounded-full">
                            Completed
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-gray-900 mb-3">{day.topic}</h3>

                      {/* Resources */}
                      <div className="space-y-2 mb-4">
                        {day.resources.map((resource, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            {resource.type === 'video' && <Video className="w-4 h-4 text-red-500" />}
                            {resource.type === 'article' && <FileText className="w-4 h-4 text-blue-500" />}
                            {resource.type === 'simulation' && <FlaskConical className="w-4 h-4 text-purple-500" />}
                            <span>{resource.title}</span>
                            <span className="text-gray-400">• {resource.duration}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>{day.problems} practice problems</span>
                          <span>• {day.estimatedTime}</span>
                        </div>

                        {!isLocked && (
                          <Button
                            onClick={() => onStartDay(day.day)}
                            size="sm"
                            className={`rounded-lg ${
                              isCompleted 
                                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                            }`}
                          >
                            {isCompleted ? 'Review' : 'Start'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
