import { CheckCircle, XCircle, ArrowLeft } from 'lucide-react';

interface Answer {
  questionId: string | number; // Support both API (_id) and mock data
  word: string;
  userAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  timedOut: boolean;
  timeSpent: number;
  pointsEarned: number;
}

interface ReviewPageProps {
  answers: Answer[];
  difficulty: 'easy' | 'medium' | 'hard';
  score: number;
  totalQuestions: number;
  onBack: () => void;
}

export const ReviewPage = ({ answers, difficulty, score, totalQuestions, onBack }: ReviewPageProps) => {
  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getDifficultyColor()}`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Review Your Answers</h1>
          <p className="text-lg text-gray-600">
            Score: <span className="font-bold text-indigo-600">{score}/{totalQuestions}</span>
          </p>
        </div>

        <div className="space-y-4">
          {answers.map((answer, index) => (
            <div
              key={answer.questionId}
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                answer.isCorrect ? 'border-green-500' : 'border-red-500'
              }`}
            >
              <div className="flex items-center justify-between gap-8">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="text-sm font-semibold text-gray-500 flex-shrink-0">
                    Q{index + 1}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {answer.word}
                  </h3>
                </div>

                <div className="flex-1 text-right">
                  {answer.timedOut ? (
                    <div>
                      <div className="flex items-center justify-end gap-2 mb-2">
                        <span className="text-red-600 font-medium">Time Ran Out</span>
                        <XCircle className="text-red-500" size={20} />
                      </div>
                      <p className="text-sm text-green-700">
                        <span className="font-semibold">Correct: </span>
                        {answer.correctAnswer}
                      </p>
                    </div>
                  ) : answer.isCorrect ? (
                    <div>
                      <div className="flex items-center justify-end gap-2 mb-1">
                        <span className="text-green-600 font-medium">{answer.userAnswer}</span>
                        <CheckCircle className="text-green-500" size={20} />
                      </div>
                      <p className="text-sm text-green-700 font-bold">
                        +{answer.pointsEarned} points
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-end gap-2 mb-2">
                        <span className="text-red-600 font-medium">{answer.userAnswer}</span>
                        <XCircle className="text-red-500" size={20} />
                      </div>
                      <p className="text-sm text-green-700">
                        <span className="font-semibold">Correct: </span>
                        {answer.correctAnswer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Questions</p>
              <p className="text-2xl font-bold text-gray-800">{totalQuestions}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Correct</p>
              <p className="text-2xl font-bold text-green-600">{score}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Incorrect</p>
              <p className="text-2xl font-bold text-red-600">{totalQuestions - score}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onBack}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg transition-colors"
          >
            Back to Score
          </button>
        </div>
      </div>
    </div>
  );
};
