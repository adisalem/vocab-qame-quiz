import { Header } from "./components/Header"
import { LandingPage } from "./components/LandingPage"
import { QuizzesPage } from "./components/QuizzesPage"
import { SideMenu } from "./components/SideMenu"
import { PlayGame } from "./components/PlayGame"
import { ScorePage } from "./components/ScorePage"
import { ReviewPage } from "./components/ReviewPage"
import { AboutPage } from "./components/AboutPage"
import { SettingsPage } from "./components/SettingsPage"
import { Login } from "./components/Login"
import { Register } from "./components/Register"
import { ForgotPassword } from "./components/ForgotPassword"
import { ResetPassword } from "./components/ResetPassword"
import { Profile } from "./components/Profile"
import { TopScore } from "./components/TopScore"
import { ChangePassword } from "./components/ChangePassword"
import type { GameSettings } from "./components/SettingsPage"
import type { GameAnswer } from "./components/PlayGame"
import type { LoginCredentials } from "./components/Login"
import type { RegisterData } from "./components/Register"
import type { UserProfile } from "./components/Profile"
import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "./hooks/useAuth"
import { gameAPI, settingsAPI, authAPI } from "./utils/apiClient"

export const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

const AppContent = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, currentUser, login, register, logout, isLoading, updateProfile } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(true); // Open by default
  const [gameDifficulty, setGameDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameTotalPoints, setGameTotalPoints] = useState<number>(0);
  const [personalBest, setPersonalBest] = useState<number>(0);
  const [personalBestPoints, setPersonalBestPoints] = useState<number>(0);
  const [gameAnswers, setGameAnswers] = useState<GameAnswer[]>([]);
  
  const [settings, setSettings] = useState<GameSettings>({
    questionsPerGame: 10,
    timerDuration: 10,
    unlockThreshold: 2000, 
  });

  const [levelScores, setLevelScores] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const [levelBestPoints, setLevelBestPoints] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const [unlockedLevels, setUnlockedLevels] = useState({
    easy: true,
    medium: false,
    hard: false,
  });

  useEffect(() => {
    const loadSettings = async () => {
      if (isAuthenticated && currentUser) {
        try {
          const response: any = await settingsAPI.getSettings();
          if (response.settings) {
            setSettings({
              questionsPerGame: response.settings.questionsPerGame,
              timerDuration: response.settings.timerDuration,
              unlockThreshold: response.settings.unlockThreshold,
            });
          }
        } catch (error) {
          console.error('Failed to load settings:', error);
        }
      }
    };
    
    loadSettings();
  }, [isAuthenticated, currentUser]);

  useEffect(() => {
    const loadUserScores = async () => {
      if (isAuthenticated && currentUser) {
        try {
          setGameScore(0);
          setLevelBestPoints({ easy: 0, medium: 0, hard: 0 });
          setUnlockedLevels({ easy: true, medium: false, hard: false });
          
          const response: any = await gameAPI.getUserScores();
          if (response.scores && response.scores.length > 0) {
            const scores = response.scores;
            const lastScore = scores[0].correctAnswers;
            setGameScore(lastScore);
            
            const bestPoints = {
              easy: 0,
              medium: 0,
              hard: 0,
            };
            
            scores.forEach((score: any) => {
              if (score.totalPoints > bestPoints[score.difficulty as keyof typeof bestPoints]) {
                bestPoints[score.difficulty as keyof typeof bestPoints] = score.totalPoints;
              }
            });
            
            setLevelBestPoints(bestPoints);
            setUnlockedLevels({
              easy: true,
              medium: bestPoints.easy >= settings.unlockThreshold,
              hard: bestPoints.medium >= settings.unlockThreshold,
            });
          } else {
            setGameScore(0);
            setLevelBestPoints({ easy: 0, medium: 0, hard: 0 });
            setUnlockedLevels({ easy: true, medium: false, hard: false });
          }
        } catch (error) {
          console.error('Failed to load user scores:', error);
          setGameScore(0);
          setLevelBestPoints({ easy: 0, medium: 0, hard: 0 });
          setUnlockedLevels({ easy: true, medium: false, hard: false });
        }
      } else {
        setGameScore(0);
        setLevelBestPoints({ easy: 0, medium: 0, hard: 0 });
        setUnlockedLevels({ easy: true, medium: false, hard: false });
      }
    };
    
    loadUserScores();
  }, [isAuthenticated, currentUser?.email, settings.unlockThreshold]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === '/' || path === '/home') return 'home';
    if (path === '/quizzes') return 'quizzes';
    if (path === '/about') return 'about';
    if (path === '/settings') return 'settings';
    if (path === '/profile') return 'profile';
    if (path === '/top-score') return 'top-score';
    if (path === '/game') return 'game';
    if (path === '/score') return 'score';
    if (path === '/review') return 'review';
    if (path === '/change-password') return 'change-password';
    return 'home';
  };

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      await login(credentials.email, credentials.password);
    } catch (error: any) {
      console.error('Login failed:', error);
      alert(error.response?.data?.error || 'Login failed. Please check your credentials.');
    }
  };

  const handleRegister = async (userData: RegisterData) => {
    try {
      await register(userData.firstName, userData.lastName, userData.email, userData.password);
    } catch (error: any) {
      console.error('Registration failed:', error);
      alert(error.response?.data?.error || 'Registration failed. Please try again.');
    }
  };

  const handleForgotPassword = async (email: string) => {
    try {
      const response: any = await authAPI.forgotPassword(email);
      
      if (response.resetLink) {
        console.log('🔗 Reset Link:', response.resetLink);
        alert(`Password reset link (check console for full link):\n\n${response.resetLink}\n\nIn production, this would be sent to your email.`);
      }
    } catch (error: any) {
      console.error('Forgot password failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleUpdateProfile = async (updatedData: UserProfile) => {
    updateProfile(updatedData);
  };

  const navigateTo = (page: 'home' | 'quizzes' | 'about' | 'settings' | 'profile' | 'top-score') => {
    navigate(`/${page === 'home' ? '' : page}`);
    if (window.innerWidth < 640) {
      setIsMenuOpen(false);
    }
  };

  const handleSettingsChange = async (newSettings: GameSettings) => {
    setSettings(newSettings);
    
    if (isAuthenticated && currentUser) {
      try {
        await settingsAPI.updateSettings({
          questionsPerGame: newSettings.questionsPerGame,
          timerDuration: newSettings.timerDuration,
          unlockThreshold: newSettings.unlockThreshold,
        });
      } catch (error) {
      }
    }
  };

  const startGame = (difficulty: 'easy' | 'medium' | 'hard') => {
    setGameDifficulty(difficulty);
    navigate('/game');
  };

  const handleGameEnd = async (score: number, answers: GameAnswer[], totalPoints: number) => {
    setGameScore(score);
    setGameTotalPoints(totalPoints);
    setGameAnswers(answers);
    const percentage = Math.round((score / settings.questionsPerGame) * 100);
    
    if (currentUser) {
      try {
        await gameAPI.submitScore({
          difficulty: gameDifficulty,
          totalQuestions: settings.questionsPerGame,
          correctAnswers: score,
          totalPoints: totalPoints
        });
      } catch (error) {
      }
    } else {
      console.log('ℹ️ Score not saved - please log in to save your scores to the leaderboard');
    }
    
    if (percentage > personalBest) {
      setPersonalBest(percentage);
    }
    if (totalPoints > personalBestPoints) {
      setPersonalBestPoints(totalPoints);
    }

    const newLevelScores = { ...levelScores };
    if (score > levelScores[gameDifficulty]) {
      newLevelScores[gameDifficulty] = score;
      setLevelScores(newLevelScores);
    }

    const newLevelBestPoints = { ...levelBestPoints };
    if (totalPoints > levelBestPoints[gameDifficulty]) {
      newLevelBestPoints[gameDifficulty] = totalPoints;
      setLevelBestPoints(newLevelBestPoints);
    }

    if (totalPoints >= settings.unlockThreshold) {
      if (gameDifficulty === 'easy' && !unlockedLevels.medium) {
        setUnlockedLevels({ ...unlockedLevels, medium: true });
      } else if (gameDifficulty === 'medium' && !unlockedLevels.hard) {
        setUnlockedLevels({ ...unlockedLevels, hard: true });
      }
    }

    navigate('/score');
  };

  const handleReplay = () => {
    navigate('/game');
  };

  const handleReviewAnswers = () => {
    navigate('/review');
  };

  const handleBackToScore = () => {
    navigate('/score');
  };

  const handleExitQuiz = () => {
    navigate('/');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-sky-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => navigate('/register')}
            onForgotPassword={() => navigate('/forgot-password')}
          />
        } />
        <Route path="/register" element={
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => navigate('/login')}
          />
        } />
        <Route path="/forgot-password" element={
          <ForgotPassword
            onResetRequest={handleForgotPassword}
            onBackToLogin={() => navigate('/login')}
          />
        } />
        <Route path="/reset-password" element={
          <ResetPassword
            onResetPassword={async (token: string, newPassword: string) => {
              try {
                await authAPI.resetPassword(token, newPassword);
              } catch (error) {
                console.error('Reset password failed:', error);
                throw error;
              }
            }}
          />
        } />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <Header toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <div className="flex flex-1 pt-32">
        <SideMenu 
          isMenuOpen={isMenuOpen} 
          navigateTo={navigateTo} 
          currentPage={getCurrentPage()}
          onLogout={handleLogout}
          userEmail={currentUser?.email || ''}
          userRole={currentUser?.role}
        />
        <main className={`flex-1 overflow-y-auto transition-all duration-300 
          ${isMenuOpen ? 'ml-64' : 'ml-0 sm:ml-64'}
        `}>
          <Routes>
            <Route path="/" element={
              <LandingPage 
                onStartGame={startGame} 
                lastScore={gameScore}
                questionsPerGame={settings.questionsPerGame}
                unlockedLevels={unlockedLevels}
                levelScores={levelScores}
                levelBestPoints={levelBestPoints}
                unlockThreshold={settings.unlockThreshold}
              />
            } />
            <Route path="/home" element={
              <LandingPage 
                onStartGame={startGame} 
                lastScore={gameScore}
                questionsPerGame={settings.questionsPerGame}
                unlockedLevels={unlockedLevels}
                levelScores={levelScores}
                levelBestPoints={levelBestPoints}
                unlockThreshold={settings.unlockThreshold}
              />
            } />
            <Route path="/quizzes" element={
              currentUser?.role === 'admin' ? (
                <QuizzesPage />
              ) : (
                <Navigate to="/" replace />
              )
            } />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/top-score" element={<TopScore currentUserEmail={currentUser?.email} />} />
            <Route path="/settings" element={
              currentUser?.role === 'admin' ? (
                <SettingsPage 
                  settings={settings}
                  onSettingsChange={handleSettingsChange}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } />
            <Route path="/profile" element={
              currentUser ? (
                <Profile 
                  userData={currentUser}
                  onUpdateProfile={handleUpdateProfile}
                  onChangePassword={() => navigate('/change-password')}
                />
              ) : <Navigate to="/" replace />
            } />
            <Route path="/change-password" element={
              isAuthenticated ? (
                <ChangePassword
                  onPasswordChange={async (currentPassword, newPassword) => {
                    try {
                      await authAPI.changePassword(currentPassword, newPassword);
                      setTimeout(async () => {
                        await handleLogout();
                      }, 2000);
                    } catch (error: any) {
                      console.error('Password change failed:', error);
                      throw error; 
                    }
                  }}
                  onCancel={() => navigate('/profile')}
                />
              ) : <Navigate to="/login" replace />
            } />
            <Route path="/game" element={
              <PlayGame 
                difficulty={gameDifficulty} 
                onGameEnd={handleGameEnd}
                onBack={handleBackToHome}
                questionsPerGame={settings.questionsPerGame}
                timerDuration={settings.timerDuration}
              />
            } />
            <Route path="/score" element={
              <ScorePage 
                score={gameScore}
                totalQuestions={settings.questionsPerGame}
                totalPoints={gameTotalPoints}
                difficulty={gameDifficulty}
                personalBest={personalBest}
                personalBestPoints={personalBestPoints}
                onReplay={handleReplay}
                onReviewAnswers={handleReviewAnswers}
                onExit={handleExitQuiz}
              />
            } />
            <Route path="/review" element={
              <ReviewPage 
                answers={gameAnswers}
                difficulty={gameDifficulty}
                score={gameScore}
                totalQuestions={settings.questionsPerGame}
                onBack={handleBackToScore}
              />
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};
