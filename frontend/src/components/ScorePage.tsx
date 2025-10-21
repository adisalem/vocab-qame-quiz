import { Trophy, TrendingUp, CheckCircle, RotateCcw, FileText, X } from 'lucide-react';

interface ScorePageProps {
  score: number;
  totalQuestions: number;
  totalPoints: number;
  difficulty: 'easy' | 'medium' | 'hard';
  personalBest: number;
  personalBestPoints: number;
  onReplay: () => void;
  onReviewAnswers: () => void;
  onExit: () => void;
}

export const ScorePage = ({ 
  score, 
  totalQuestions, 
  totalPoints,
  difficulty, 
  personalBestPoints,
  onReplay, 
  onReviewAnswers, 
  onExit 
}: ScorePageProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const isNewBest = totalPoints > personalBestPoints;

  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPerformanceMessage = () => {
    if (percentage === 100) return 'Perfect Score! ';
    if (percentage >= 80) return 'Excellent Work! ';
    if (percentage >= 60) return 'Good Job!';
    if (percentage >= 40) return 'Keep Practicing!';
    return 'Don\'t Give Up! ';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-8">
      <div className="max-w-7xl w-full mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
            <p className="text-lg text-gray-600">{getPerformanceMessage()}</p>
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-40 h-40 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 relative">
              <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                <div>
                  <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-indigo-600">{totalPoints}</p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Your Score</h2>
            <p className="text-sm text-gray-600 mt-1">{score}/{totalQuestions} correct ({percentage}%)</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="text-orange-600" size={24} />
                <h3 className="text-lg font-semibold text-gray-800">Personal Best</h3>
              </div>
              <p className="text-3xl font-bold text-orange-600">{personalBestPoints}</p>
              <p className="text-xs text-gray-600 mt-1">points</p>
              {isNewBest && (
                <p className="text-sm text-orange-600 mt-2 font-semibold">🎉 New Record!</p>
              )}
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="text-green-600" size={24} />
                <h3 className="text-lg font-semibold text-gray-800">Words You Got Right</h3>
              </div>
              <p className="text-3xl font-bold text-green-600">
                {score} of {totalQuestions}
              </p>
            </div>
          </div>

          <div className="text-center mb-8">
            <span className={`inline-block px-6 py-2 rounded-full text-sm font-semibold ${getDifficultyColor()}`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={onReplay}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 flex items-center justify-between group"
          >
            <span className="flex items-center gap-3">
              <RotateCcw size={24} />
              <span className="text-lg">Replay "{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}" Vocab</span>
            </span>
            <span className="text-2xl group-hover:translate-x-2 transition-transform">›</span>
          </button>

          <button
            onClick={onReviewAnswers}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 flex items-center justify-between group"
          >
            <span className="flex items-center gap-3">
              <FileText size={24} />
              <span className="text-lg">Review Answers</span>
            </span>
            <span className="text-2xl group-hover:translate-x-2 transition-transform">›</span>
          </button>

          <button
            onClick={onExit}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 flex items-center justify-between group"
          >
            <span className="flex items-center gap-3">
              <X size={24} />
              <span className="text-lg">Exit Quiz</span>
            </span>
            <span className="text-2xl group-hover:translate-x-2 transition-transform">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};
