import { useState } from 'react';
import { ChevronRight, ChevronLeft, Eye, Ear, BookOpen, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { AssessmentData } from '../App';

interface AssessmentProps {
  onComplete: (data: AssessmentData) => void;
}

const questions = [
  {
    type: 'mcq',
    question: 'What is the derivative of x² with respect to x?',
    options: ['2x', 'x', '2', 'x²'],
    correctAnswer: 0
  },
  {
    type: 'mcq',
    question: 'Which law states that energy cannot be created or destroyed?',
    options: ['Newton\'s Law', 'Law of Thermodynamics', 'Ohm\'s Law', 'Boyle\'s Law'],
    correctAnswer: 1
  },
  {
    type: 'slider',
    question: 'How would you rate your understanding of calculus fundamentals?',
    min: 0,
    max: 100
  },
  {
    type: 'mcq',
    question: 'What is the integral of 2x?',
    options: ['x²', 'x² + C', '2', '2x²'],
    correctAnswer: 1
  },
  {
    type: 'slider',
    question: 'How comfortable are you with mathematical proofs?',
    min: 0,
    max: 100
  },
  {
    type: 'mcq',
    question: 'What is the first law of thermodynamics also known as?',
    options: ['Law of Entropy', 'Law of Conservation of Energy', 'Law of Heat Transfer', 'Law of Temperature'],
    correctAnswer: 1
  },
  {
    type: 'subject',
    question: 'Which subject would you like to focus on?',
    options: ['Calculus', 'Thermodynamics', 'Physics', 'Linear Algebra']
  },
  {
    type: 'learning-style',
    question: 'How do you learn best?',
    options: [
      { name: 'Visual', icon: Eye, description: 'Diagrams, videos, and images' },
      { name: 'Auditory', icon: Ear, description: 'Lectures and discussions' },
      { name: 'Read-Write', icon: BookOpen, description: 'Notes and articles' },
      { name: 'Kinesthetic', icon: Zap, description: 'Hands-on practice' }
    ]
  },
  {
    type: 'difficulty',
    question: 'What difficulty level would you prefer?',
    options: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
  },
  {
    type: 'goal',
    question: 'Confirm your learning goal duration',
    options: ['30 Days']
  }
];

export function Assessment({ onComplete }: AssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<any[]>(new Array(questions.length).fill(null));

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (answer: any) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate results
      let correctAnswers = 0;
      questions.forEach((q, i) => {
        if (q.type === 'mcq' && 'correctAnswer' in q && answers[i] === q.correctAnswer) {
          correctAnswers++;
        }
      });

      const mcqCount = questions.filter(q => q.type === 'mcq' && 'correctAnswer' in q).length;
      const knowledgeScore = Math.round((correctAnswers / mcqCount) * 100);

      const assessmentData: AssessmentData = {
        knowledgeScore,
        learningStyle: answers[7] || 'Visual',
        subject: answers[6] || 'Calculus',
        difficulty: answers[8] || 'Intermediate',
        strengths: knowledgeScore >= 70 
          ? ['Problem Solving', 'Mathematical Reasoning', 'Concept Application']
          : ['Conceptual Understanding', 'Basic Principles'],
        weakAreas: knowledgeScore < 70
          ? ['Advanced Topics', 'Complex Problem Solving', 'Integration Techniques']
          : ['Advanced Integration', 'Multi-variable Calculus']
      };

      onComplete(assessmentData);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const currentQ = questions[currentQuestion];
  const canProceed = answers[currentQuestion] !== null;

  return (
    <div className="min-h-screen p-6 pt-12">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-purple-600">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="mb-6 text-gray-900">
            {currentQ.question}
          </h2>

          {/* MCQ Questions */}
          {currentQ.type === 'mcq' && (
            <RadioGroup
              value={answers[currentQuestion]?.toString()}
              onValueChange={(value) => handleAnswer(parseInt(value))}
            >
              <div className="space-y-3">
                {currentQ.options?.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      answers[currentQuestion] === index
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                    onClick={() => handleAnswer(index)}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {/* Slider Questions */}
          {currentQ.type === 'slider' && (
            <div className="space-y-6">
              <Slider
                value={[answers[currentQuestion] || 50]}
                onValueChange={(value) => handleAnswer(value[0])}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>No Knowledge</span>
                <span className="text-purple-600">{answers[currentQuestion] || 50}%</span>
                <span>Expert</span>
              </div>
            </div>
          )}

          {/* Learning Style */}
          {currentQ.type === 'learning-style' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options?.map((option: any, index) => {
                const Icon = option.icon;
                return (
                  <div
                    key={index}
                    onClick={() => handleAnswer(option.name)}
                    className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                      answers[currentQuestion] === option.name
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <Icon className="w-10 h-10 text-purple-600 mb-3" />
                    <h3 className="text-gray-900 mb-1">{option.name}</h3>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Subject, Difficulty, Goal */}
          {(currentQ.type === 'subject' || currentQ.type === 'difficulty' || currentQ.type === 'goal') && (
            <div className="grid grid-cols-2 gap-3">
              {currentQ.options?.map((option, index) => (
                <div
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                    answers[currentQuestion] === option
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          {currentQuestion > 0 && (
            <Button
              onClick={handleBack}
              variant="outline"
              className="px-6 py-6 rounded-xl"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
          )}
          
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl disabled:opacity-50"
          >
            {currentQuestion < questions.length - 1 ? 'Next' : 'Complete Assessment'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
