import { useState } from 'react';
import { Play, FileText, FlaskConical, MessageCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

interface DailyLessonProps {
  day: number;
  subject: string;
  onComplete: () => void;
  onOpenChat: () => void;
}

export function DailyLesson({ day, subject, onComplete, onOpenChat }: DailyLessonProps) {
  const [currentSection, setCurrentSection] = useState<'lesson' | 'quiz' | 'problems'>('lesson');
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [problemsSolved, setProblemsSolved] = useState(0);

  const quizQuestions = [
    {
      question: 'What is the main concept covered in today\'s lesson?',
      options: ['Derivatives', 'Limits', 'Integration', 'Continuity'],
      correct: 0
    },
    {
      question: 'Which formula applies to this topic?',
      options: ['f\'(x) = lim h→0 [f(x+h)-f(x)]/h', 'f(x) = mx + b', 'a² + b² = c²', 'E = mc²'],
      correct: 0
    }
  ];

  const problems = [
    'Find the derivative of f(x) = 3x² + 2x - 5',
    'Calculate lim(x→2) of (x² - 4)/(x - 2)',
    'Determine if f(x) = |x| is differentiable at x = 0',
    'Find dy/dx for y = sin(x) + cos(x)',
    'Compute the derivative of f(x) = e^x · ln(x)'
  ];

  const progress = currentSection === 'lesson' ? 33 : currentSection === 'quiz' ? 66 : 100;

  const handleQuizAnswer = (questionIndex: number, answer: number) => {
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = answer;
    setQuizAnswers(newAnswers);
  };

  const handleNextSection = () => {
    if (currentSection === 'lesson') {
      setCurrentSection('quiz');
    } else if (currentSection === 'quiz') {
      setCurrentSection('problems');
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen p-6 pt-12 pb-32">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-gray-900">Day {day}</h1>
            <Button
              onClick={onOpenChat}
              size="sm"
              variant="outline"
              className="rounded-lg"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              AI Tutor
            </Button>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2 text-sm">
            <span className={currentSection === 'lesson' ? 'text-purple-600' : 'text-gray-500'}>Lesson</span>
            <span className={currentSection === 'quiz' ? 'text-purple-600' : 'text-gray-500'}>Quiz</span>
            <span className={currentSection === 'problems' ? 'text-purple-600' : 'text-gray-500'}>Problems</span>
          </div>
        </div>

        {/* Lesson Section */}
        {currentSection === 'lesson' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-900 mb-4">Today's Lesson</h2>
              
              {/* Video */}
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-8 mb-4 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white rounded-full p-6 inline-block mb-3 shadow-lg">
                    <Play className="w-12 h-12 text-purple-600" />
                  </div>
                  <p className="text-gray-700">Introduction to Derivatives</p>
                  <p className="text-sm text-gray-500">15 min video lesson</p>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-blue-50 rounded-xl p-6 mb-4">
                <h3 className="text-gray-900 mb-3">Key Concepts</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Understanding rate of change and slopes</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>The limit definition of derivatives</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Basic derivative rules and notation</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-600">•</span>
                    <span>Practical applications in physics and economics</span>
                  </li>
                </ul>
              </div>

              {/* Additional Resources */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-gray-900">Article: Understanding Derivatives</p>
                    <p className="text-sm text-gray-500">10 min read</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
                  <FlaskConical className="w-5 h-5 text-purple-600" />
                  <div className="flex-1">
                    <p className="text-gray-900">Interactive Simulation</p>
                    <p className="text-sm text-gray-500">Visualize derivatives in real-time</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleNextSection}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl"
            >
              Continue to Quiz
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}

        {/* Quiz Section */}
        {currentSection === 'quiz' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-900 mb-6">Today's Quiz</h2>

              <div className="space-y-6">
                {quizQuestions.map((q, qIndex) => (
                  <div key={qIndex} className="pb-6 border-b last:border-b-0">
                    <p className="text-gray-900 mb-4">{q.question}</p>
                    <RadioGroup
                      value={quizAnswers[qIndex]?.toString()}
                      onValueChange={(value) => handleQuizAnswer(qIndex, parseInt(value))}
                    >
                      <div className="space-y-2">
                        {q.options.map((option, oIndex) => (
                          <div
                            key={oIndex}
                            className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                              quizAnswers[qIndex] === oIndex
                                ? 'border-purple-600 bg-purple-50'
                                : 'border-gray-200 hover:border-purple-300'
                            }`}
                            onClick={() => handleQuizAnswer(qIndex, oIndex)}
                          >
                            <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-${oIndex}`} />
                            <Label htmlFor={`q${qIndex}-${oIndex}`} className="flex-1 cursor-pointer">
                              {option}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleNextSection}
              disabled={quizAnswers.length < quizQuestions.length}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl disabled:opacity-50"
            >
              Continue to Practice Problems
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}

        {/* Problems Section */}
        {currentSection === 'problems' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-gray-900 mb-6">Practice Problems</h2>

              <div className="space-y-4">
                {problems.map((problem, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      index < problemsSolved
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                        index < problemsSolved ? 'bg-green-500' : 'bg-gray-200'
                      }`}>
                        {index < problemsSolved ? (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        ) : (
                          <span className="text-gray-600">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 mb-3">{problem}</p>
                        {index >= problemsSolved && (
                          <Button
                            onClick={() => setProblemsSolved(index + 1)}
                            size="sm"
                            variant="outline"
                            className="rounded-lg"
                          >
                            Solve Problem
                          </Button>
                        )}
                        {index < problemsSolved && (
                          <p className="text-sm text-green-600">Completed ✓</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleNextSection}
              disabled={problemsSolved < problems.length}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-6 rounded-xl disabled:opacity-50"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Complete Day {day}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
