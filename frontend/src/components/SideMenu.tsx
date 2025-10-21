import { Home, Trophy, Settings, Info, BookOpen, User, LogOut } from 'lucide-react';

interface SideMenuProps {
  isMenuOpen: boolean;
  navigateTo: (page: 'home' | 'quizzes' | 'about' | 'settings' | 'profile' | 'top-score') => void;
  currentPage: string;
  onLogout: () => void;
  userEmail: string;
  userRole?: 'admin' | 'user';
}

export const SideMenu = ({ isMenuOpen, navigateTo, currentPage, onLogout, userEmail, userRole = 'user' }: SideMenuProps) => {
  return (
    <div
      className={`fixed top-32 left-0 h-[calc(100vh-8rem)] bg-sky-900 text-white transition-all duration-300 ease-in-out shadow-2xl overflow-y-auto z-40
        ${isMenuOpen ? 'w-64' : 'w-0 sm:w-64'}
      `}
    >
      <div className={`p-6 ${isMenuOpen ? 'opacity-100' : 'opacity-0 sm:opacity-100'} transition-opacity duration-300`}>
        <div className="mb-6 pb-4 border-b border-sky-700">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              userRole === 'admin' ? 'bg-purple-600' : 'bg-sky-700'
            }`}>
              <User size={20} />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm text-sky-200">Logged in as</p>
              <p className="text-sm font-semibold truncate">{userEmail}</p>
            </div>
          </div>
          {userRole === 'admin' && (
            <div className="flex items-center gap-2 mt-2 px-2">
              <span className="text-xs bg-purple-500 text-white px-3 py-1 rounded-full font-semibold">
                👑 Administrator
              </span>
            </div>
          )}
        </div>

        <nav className="space-y-4">
          <button
            onClick={() => navigateTo('home')}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
              currentPage === 'home' ? 'bg-sky-700' : 'hover:bg-sky-800'
            }`}
          >
            <Home size={24} />
            <span className="text-lg whitespace-nowrap">Dashboard</span>
          </button>
          <button
            onClick={() => navigateTo('profile')}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
              currentPage === 'profile' ? 'bg-sky-700' : 'hover:bg-sky-800'
            }`}
          >
            <User size={24} />
            <span className="text-lg whitespace-nowrap">Profile</span>
          </button>
          {userRole === 'admin' && (
            <button
              onClick={() => navigateTo('quizzes')}
              className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
                currentPage === 'quizzes' ? 'bg-sky-700' : 'hover:bg-sky-800'
              }`}
            >
              <BookOpen size={24} />
              <span className="text-lg whitespace-nowrap">Quizzes</span>
            </button>
          )}
          <button
            onClick={() => navigateTo('top-score')}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
              currentPage === 'top-score' ? 'bg-sky-700' : 'hover:bg-sky-800'
            }`}
          >
            <Trophy size={24} />
            <span className="text-lg whitespace-nowrap">Top Score</span>
          </button>
          {userRole === 'admin' && (
            <button
              onClick={() => navigateTo('settings')}
              className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
                currentPage === 'settings' ? 'bg-sky-700' : 'hover:bg-sky-800'
              }`}
            >
              <Settings size={24} />
              <span className="text-lg whitespace-nowrap">Settings</span>
            </button>
          )}
          <button
            onClick={() => navigateTo('about')}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors ${
              currentPage === 'about' ? 'bg-sky-700' : 'hover:bg-sky-800'
            }`}
          >
            <Info size={24} />
            <span className="text-lg whitespace-nowrap">About</span>
          </button>

          <div className="pt-4 mt-4 border-t border-sky-700">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-4 p-3 rounded-lg transition-colors bg-red-600 hover:bg-red-700"
            >
              <LogOut size={24} />
              <span className="text-lg whitespace-now rap">Logout</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};
