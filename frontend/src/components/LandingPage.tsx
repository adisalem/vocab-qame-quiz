import { Lock, Trophy } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onStartGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
  lastScore: number;
  questionsPerGame: number;
  unlockedLevels: {
    easy: boolean;
    medium: boolean;
    hard: boolean;
  };
  levelScores: {
    easy: number;
    medium: number;
    hard: number;
  };
  levelBestPoints: {
    easy: number;
    medium: number;
    hard: number;
  };
  unlockThreshold: number;
}

export const LandingPage = ({ 
  onStartGame, 
  lastScore,
  questionsPerGame,
  unlockedLevels, 
  levelBestPoints,
  unlockThreshold 
}: LandingPageProps) => {
  const [showMediumTooltip, setShowMediumTooltip] = useState(false);
  const [showHardTooltip, setShowHardTooltip] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-8">
      <div className="max-w-7xl w-full mx-auto">
        {lastScore > 0 && (
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-lg shadow-lg">
              <Trophy className="text-yellow-500" size={32} />
              <div>
                <p className="text-sm text-gray-600">Your Last Score</p>
                <p className="text-3xl font-bold text-indigo-600">{lastScore}/{questionsPerGame}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-12 items-center relative">
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
            How Strong is Your
            <span className="block text-indigo-600 mt-2">Vocabulary?</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Test your word knowledge and challenge yourself!
          </p>
        </div>

        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-indigo-400 to-transparent transform -translate-x-1/2"></div>

        <div className="flex flex-col gap-6">
          <button
            onClick={() => onStartGame('easy')}
            className="relative bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-8 rounded-lg shadow-lg transform transition hover:scale-105 active:scale-95 text-xl"
          >
            <div className="flex items-center justify-between">
              <span>Easy</span>
              {levelBestPoints.easy > 0 && (
                <span className="text-sm bg-green-700 px-3 py-1 rounded-full">
                  Best: {levelBestPoints.easy} pts
                </span>
              )}
            </div>
          </button>

          <div className="relative">
            <button
              onClick={() => unlockedLevels.medium ? onStartGame('medium') : setShowMediumTooltip(!showMediumTooltip)}
              onMouseEnter={() => !unlockedLevels.medium && setShowMediumTooltip(true)}
              onMouseLeave={() => setShowMediumTooltip(false)}
              className={`w-full relative font-bold py-6 px-8 rounded-lg shadow-lg text-xl transition ${
                unlockedLevels.medium
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white transform hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-gray-400 text-white opacity-75 cursor-help'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Medium</span>
                {unlockedLevels.medium ? (
                  levelBestPoints.medium > 0 && (
                    <span className="text-sm bg-yellow-700 px-3 py-1 rounded-full">
                      Best: {levelBestPoints.medium} pts
                    </span>
                  )
                ) : (
                  <Lock className="w-6 h-6 ml-3" />
                )}
              </div>
            </button>
            
            {!unlockedLevels.medium && showMediumTooltip && (
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl z-10 text-sm whitespace-nowrap">
                <div className="text-center">
                  <p className="font-semibold">🔒 Locked</p>
                  <p className="text-gray-300">Score {unlockThreshold.toLocaleString()} points on Easy to unlock</p>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-3 h-3 bg-gray-900"></div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => unlockedLevels.hard ? onStartGame('hard') : setShowHardTooltip(!showHardTooltip)}
              onMouseEnter={() => !unlockedLevels.hard && setShowHardTooltip(true)}
              onMouseLeave={() => setShowHardTooltip(false)}
              className={`w-full relative font-bold py-6 px-8 rounded-lg shadow-lg text-xl transition ${
                unlockedLevels.hard
                  ? 'bg-red-500 hover:bg-red-600 text-white transform hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-gray-400 text-white opacity-75 cursor-help'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Hard</span>
                {unlockedLevels.hard ? (
                  levelBestPoints.hard > 0 && (
                    <span className="text-sm bg-red-700 px-3 py-1 rounded-full">
                      Best: {levelBestPoints.hard} pts
                    </span>
                  )
                ) : (
                  <Lock className="w-6 h-6 ml-3" />
                )}
              </div>
            </button>
            
            {!unlockedLevels.hard && showHardTooltip && (
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl z-10 text-sm whitespace-nowrap">
                <div className="text-center">
                  <p className="font-semibold">🔒 Locked</p>
                  <p className="text-gray-300">Score {unlockThreshold.toLocaleString()} points on Medium to unlock</p>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-3 h-3 bg-gray-900"></div>
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
