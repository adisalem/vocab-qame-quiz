import { useState, useEffect } from 'react';
import { Clock, Award, Loader2 } from 'lucide-react';
import { gameAPI } from '../utils/apiClient';

interface PlayGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onGameEnd: (score: number, answers: GameAnswer[], totalPoints: number) => void;
  onBack: () => void;
  questionsPerGame: number;
  timerDuration: number;
}

export interface GameAnswer {
  questionId: string;
  word: string;
  userAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  timedOut: boolean;
  timeSpent: number;
  pointsEarned: number;
}

interface Question {
  _id: string;
  word: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export const PlayGame = ({ difficulty, onGameEnd, onBack, questionsPerGame, timerDuration }: PlayGameProps) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timerDuration);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [lastPointsEarned, setLastPointsEarned] = useState<number>(0);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response: any = await gameAPI.getQuestions(difficulty, questionsPerGame);
        setQuestions(response.questions || []);
        setLoading(false);
      } catch (err: any) {
        console.error('Failed to fetch questions:', err);
        setError(err.message || 'Failed to load questions. Please try logging in again.');
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [difficulty, questionsPerGame]);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const calculatePoints = (timeSpent: number, isCorrect: boolean): number => {
    if (!isCorrect) return 0;
    if (timerDuration === 0) return 300;
    
    const speedPercentage = (timeSpent / timerDuration) * 100;
    const points = 400 - (speedPercentage * 3.6);
    
    return Math.round(Math.max(40, Math.min(400, points)));
  };

  useEffect(() => {
    if (timerDuration === 0 || !currentQuestion) return;
    
    if (timeRemaining > 0 && !showFeedback) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && !showFeedback) {
      handleTimeUp();
    }
  }, [timeRemaining, showFeedback, timerDuration, currentQuestion]);

  const handleTimeUp = () => {
    setShowFeedback(true);
    setIsCorrect(false);
    
    const answerRecord: GameAnswer = {
      questionId: currentQuestion._id,
      word: currentQuestion.word,
      userAnswer: null,
      correctAnswer: currentQuestion.options[currentQuestion.correctAnswer],
      isCorrect: false,
      timedOut: true,
      timeSpent: timerDuration,
      pointsEarned: 0
    };
    const updatedAnswers = [...answers, answerRecord];
    setAnswers(updatedAnswers);
    
    setTimeout(() => {
      moveToNextQuestion(updatedAnswers, false, 0);
    }, 1500);
  };

  const handleAnswerClick = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (showFeedback || selectedAnswer !== null) return;

    setSelectedAnswer(optionKey);
    const correct = optionKey === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    
    const timeSpent = timerDuration === 0 ? 0 : timerDuration - timeRemaining;
    const pointsEarned = calculatePoints(timeSpent, correct);
    setLastPointsEarned(pointsEarned);
    
    if (correct) {
      setScore(score + 1);
      setTotalPoints(totalPoints + pointsEarned);
    }
    
    const answerRecord: GameAnswer = {
      questionId: currentQuestion._id,
      word: currentQuestion.word,
      userAnswer: currentQuestion.options[optionKey],
      correctAnswer: currentQuestion.options[currentQuestion.correctAnswer],
      isCorrect: correct,
      timedOut: false,
      timeSpent: timeSpent,
      pointsEarned: pointsEarned
    };
    const updatedAnswers = [...answers, answerRecord];
    setAnswers(updatedAnswers);
    
    setShowFeedback(true);

    setTimeout(() => {
      moveToNextQuestion(updatedAnswers, correct, pointsEarned);
    }, 1500);
  };

  const moveToNextQuestion = (finalAnswers?: GameAnswer[], wasCorrect?: boolean, points?: number) => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimeRemaining(timerDuration);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setIsCorrect(false);
      setLastPointsEarned(0);
    } else {
     
      const answersToSend = finalAnswers || answers;
      const finalScore = wasCorrect !== undefined ? (score + (wasCorrect ? 1 : 0)) : score;
      const finalPoints = points !== undefined ? (totalPoints + points) : totalPoints;
      onGameEnd(finalScore, answersToSend, finalPoints);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Questions...</h2>
          <p className="text-gray-600">Preparing your {difficulty} level quiz</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:scale-105 transition-transform"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Questions Available</h2>
          <p className="text-gray-600 mb-6">There are no {difficulty} questions available at this time.</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:scale-105 transition-transform"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const optionKeys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8 relative">
        <div className="flex justify-between items-center mb-8">
          <div className="text-lg font-semibold text-gray-700">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </div>
          <div className="flex items-center gap-4">
            {timerDuration > 0 && (
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
                timeRemaining <= 3 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
              }`}>
                <Clock size={20} />
                <span className="font-bold text-xl">{timeRemaining}s</span>
              </div>
            )}
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-600 rounded-xl">
              <Award size={20} />
              <span className="font-bold text-xl">{totalPoints}</span>
            </div>
          </div>
        </div>

        <div className="w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            {currentQuestion.word}
          </h2>
          <p className="text-gray-600 text-lg">
            Select the best meaning:
          </p>
        </div>

        <div className="grid gap-4 mb-8">
          {optionKeys.map((key) => {
            const isSelected = selectedAnswer === key;
            const isCorrectOption = key === currentQuestion.correctAnswer;
            
            let buttonStyle = "bg-gray-50 hover:bg-gray-100 text-gray-800";
            
            if (showFeedback) {
              if (isCorrectOption) {
                buttonStyle = "bg-green-100 border-2 border-green-500 text-green-800";
              } else if (isSelected && !isCorrect) {
                buttonStyle = "bg-red-100 border-2 border-red-500 text-red-800";
              } else {
                buttonStyle = "bg-gray-50 text-gray-500";
              }
            } else if (isSelected) {
              buttonStyle = "bg-purple-100 border-2 border-purple-500 text-purple-800";
            }

            return (
              <button
                key={key}
                onClick={() => handleAnswerClick(key)}
                disabled={showFeedback}
                className={`p-6 rounded-2xl text-left font-semibold text-lg transition-all ${buttonStyle} ${
                  !showFeedback && 'hover:scale-105 hover:shadow-lg'
                }`}
              >
                <span className="font-bold mr-3">{key}.</span>
                {currentQuestion.options[key]}
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div className={`text-center p-6 rounded-2xl ${
            isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            <div className="text-4xl mb-2">{isCorrect ? '✅' : '❌'}</div>
            <div className="text-2xl font-bold mb-2">
              {isCorrect ? 'Correct!' : 'Incorrect!'}
            </div>
            {isCorrect && lastPointsEarned > 0 && (
              <div className="text-lg font-semibold">
                +{lastPointsEarned} points!
              </div>
            )}
            {!isCorrect && (
              <div className="text-lg">
                Correct answer: <span className="font-bold">{currentQuestion.correctAnswer}. {currentQuestion.options[currentQuestion.correctAnswer]}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 text-center text-gray-600 font-semibold">
          Current Score: {score} / {currentQuestionIndex + 1} | Total Points: {totalPoints}
        </div>
      </div>
    </div>
  );
};
