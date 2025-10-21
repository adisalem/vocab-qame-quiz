import { useState, useEffect } from 'react';
import { User, Edit2, Save, X, Lock, Trophy, TrendingUp, Target, Loader2 } from 'lucide-react';
import { userAPI, gameAPI } from '../utils/apiClient';

interface ProfileProps {
  userData: UserProfile;
  onUpdateProfile: (updatedData: UserProfile) => void;
  onChangePassword: () => void;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'user';
}

export const Profile = ({ userData, onUpdateProfile, onChangePassword }: ProfileProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState(userData.firstName);
  const [lastName, setLastName] = useState(userData.lastName);
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
  }>({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  
  const [gameStats, setGameStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [recentScores, setRecentScores] = useState<any[]>([]);

  useEffect(() => {
    setFirstName(userData.firstName);
    setLastName(userData.lastName);
  }, [userData]);

  useEffect(() => {
    const loadGameStats = async () => {
      try {
        setLoadingStats(true);
        const response: any = await gameAPI.getUserScores();
        
        if (response.scores && response.stats) {
          setRecentScores(response.scores.slice(0, 5)); // Get top 5 recent scores
          setGameStats(response.stats);
        }
      } catch (error) {
        console.error('Failed to load game statistics:', error);
      } finally {
        setLoadingStats(false);
      }
    };

    loadGameStats();
  }, []);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      try {
        setIsUpdating(true);
        setUpdateError(null);
        setUpdateSuccess(false);

        const updatedData = {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
        };

        await userAPI.updateProfile(updatedData);
        
        onUpdateProfile({
          ...updatedData,
          email: userData.email,
          role: userData.role,
        });
        
        setIsEditing(false);
        setUpdateSuccess(true);
        
        setTimeout(() => setUpdateSuccess(false), 3000);
      } catch (error: any) {
        console.error('Failed to update profile:', error);
        setUpdateError(error.response?.data?.error || 'Failed to update profile. Please try again.');
      } finally {
        setIsUpdating(false);
      }
    }
  };

  const handleCancel = () => {
    setFirstName(userData.firstName);
    setLastName(userData.lastName);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gradient-to-r from-sky-500 to-purple-600 p-4 rounded-full">
              <User className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Your Information</h1>
              <p className="text-lg text-gray-600 mt-2">Manage your personal details</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                First Name
              </label>
              {isEditing ? (
                <div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.firstName
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-sky-500 focus:ring-sky-200'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 px-4 py-3 rounded-lg border-2 border-gray-200">
                  <p className="text-gray-800 font-medium text-lg">{userData.firstName}</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Last Name
              </label>
              {isEditing ? (
                <div>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.lastName
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-sky-500 focus:ring-sky-200'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 px-4 py-3 rounded-lg border-2 border-gray-200">
                  <p className="text-gray-800 font-medium text-lg">{userData.lastName}</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <div className="bg-gray-100 px-4 py-3 rounded-lg border-2 border-gray-300 opacity-75">
                <p className="text-gray-700 font-medium text-lg">{userData.email}</p>
              </div>
              <p className="text-gray-500 text-xs mt-1">Email cannot be changed</p>
            </div>

            {updateSuccess && (
              <div className="bg-green-100 border-2 border-green-500 text-green-700 px-4 py-3 rounded-lg">
                ✓ Profile updated successfully!
              </div>
            )}
            {updateError && (
              <div className="bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg">
                {updateError}
              </div>
            )}

            <div className="pt-4">
              {isEditing ? (
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    disabled={isUpdating}
                    className="flex-1 bg-gradient-to-r from-sky-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-sky-600 hover:to-purple-700 transform transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={20} />
                        Save Changes
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={isUpdating}
                    className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <X size={20} />
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-sky-600 hover:to-purple-700 transform transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
                >
                  <Edit2 size={20} />
                  Edit Information
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Security</h2>
          <p className="text-gray-600 mb-6">Manage your account security settings</p>
          <button
            onClick={onChangePassword}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 rounded-lg hover:from-purple-600 hover:to-pink-700 transform transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
          >
            <Lock size={20} />
            Change Password
          </button>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Trophy className="text-yellow-500" />
            Game Statistics
          </h2>
          
          {loadingStats ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="animate-spin text-sky-500" size={48} />
            </div>
          ) : gameStats ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="text-blue-600" size={24} />
                    <h3 className="text-sm font-semibold text-gray-700">Total Games</h3>
                  </div>
                  <p className="text-3xl font-bold text-blue-600">{gameStats.totalGames}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="text-purple-600" size={24} />
                    <h3 className="text-sm font-semibold text-gray-700">Average Score</h3>
                  </div>
                  <p className="text-3xl font-bold text-purple-600">{gameStats.averageScore}</p>
                  <p className="text-xs text-gray-600 mt-1">points per game</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg border-2 border-yellow-200">
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy className="text-yellow-600" size={24} />
                    <h3 className="text-sm font-semibold text-gray-700">Best Score</h3>
                  </div>
                  <p className="text-3xl font-bold text-yellow-600">{gameStats.bestScore}</p>
                  <p className="text-xs text-gray-600 mt-1">points</p>
                </div>
              </div>

              {recentScores.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Games</h3>
                  <div className="space-y-3">
                    {recentScores.map((score, index) => (
                      <div
                        key={score._id || index}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            score.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                            score.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {score.difficulty.charAt(0).toUpperCase() + score.difficulty.slice(1)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">
                              {score.correctAnswers}/{score.totalQuestions} correct
                            </p>
                            <p className="text-sm text-gray-600">
                              {new Date(score.completedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-sky-600">{score.totalPoints}</p>
                          <p className="text-xs text-gray-500">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <Trophy className="mx-auto text-gray-300 mb-4" size={64} />
              <p className="text-gray-500 text-lg">No games played yet</p>
              <p className="text-gray-400 text-sm mt-2">Start playing to see your statistics!</p>
            </div>
          )}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Note:</span> Your email address is used for login and cannot be modified. 
            If you need to change your email, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
};
