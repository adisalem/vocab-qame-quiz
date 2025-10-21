import { Trophy, Medal, Award, Crown, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { gameAPI } from '../utils/apiClient';

interface LeaderboardEntry {
  _id: string;
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  totalPoints: number;
  difficulty: 'easy' | 'medium' | 'hard';
  completedAt: string;
  correctAnswers: number;
  totalQuestions: number;
}

interface TopScoreProps {
  currentUserEmail?: string;
}

export const TopScore = ({ currentUserEmail }: TopScoreProps) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const response: any = await gameAPI.getLeaderboard();
      const validEntries = (response.leaderboard || []).filter((entry: LeaderboardEntry) => 
        entry.userId && entry.userId.firstName && entry.userId.lastName
      );
      setLeaderboard(validEntries);
    } catch (err: any) {
      console.error('Failed to fetch leaderboard:', err);
      setError('Failed to load leaderboard. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-500" size={28} />;
      case 2:
        return <Medal className="text-gray-400" size={24} />;
      case 3:
        return <Medal className="text-amber-600" size={24} />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getDifficultyColor(
          difficulty
        )}`}
      >
        {difficulty}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-4 rounded-full">
              <Trophy className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Top Score</h1>
              <p className="text-lg text-gray-600 mt-2">
                Compete with players worldwide and climb the ranks!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-sky-600 to-purple-600 p-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <Trophy size={28} />
              Top Rankings
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase">
                    Player
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase">
                    Score
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase">
                    Difficulty
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex justify-center items-center">
                        <Loader2 className="animate-spin text-indigo-600 mr-3" size={32} />
                        <span className="text-gray-600">Loading leaderboard...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <p className="text-red-600">{error}</p>
                    </td>
                  </tr>
                ) : leaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <p className="text-gray-500">No scores yet. Be the first to play!</p>
                    </td>
                  </tr>
                ) : (
                  leaderboard.map((entry, index) => {
                    if (!entry.userId || !entry.userId.firstName) {
                      return null;
                    }
                    
                    return (
                      <tr
                        key={entry._id}
                        className={`border-b border-gray-200 transition-colors ${
                          entry.userId.email === currentUserEmail
                            ? 'bg-sky-50 border-sky-300'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {getRankIcon(index + 1)}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-gray-800 flex items-center gap-2">
                              {entry.userId.firstName} {entry.userId.lastName}
                            {entry.userId.email === currentUserEmail && (
                              <span className="text-xs bg-sky-600 text-white px-2 py-1 rounded-full">
                                You
                              </span>
                            )}
                          </p>
                        </div>
                      </td>


                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Award
                            className={
                              entry.totalPoints >= 3500
                                ? 'text-yellow-500'
                                : entry.totalPoints >= 2500
                                ? 'text-green-500'
                                : entry.totalPoints >= 1500
                                ? 'text-blue-500'
                                : 'text-gray-400'
                            }
                            size={20}
                          />
                          <span className="text-xl font-bold text-gray-800">{entry.totalPoints.toLocaleString()}</span>
                          <span className="text-sm text-gray-500">pts</span>
                        </div>
                      </td>


                      <td className="px-6 py-4">{getDifficultyBadge(entry.difficulty)}</td>

                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{formatDate(entry.completedAt)}</span>
                      </td>
                    </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold"> Pro Tip:</span> Answer quickly to earn more points! You can earn 40-400 points per question based on your speed. Higher difficulty levels have harder words!
          </p>
        </div>
      </div>
    </div>
  );
};
