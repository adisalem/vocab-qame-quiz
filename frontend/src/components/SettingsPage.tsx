import { Settings, Trophy } from 'lucide-react';

interface SettingsPageProps {
  settings: GameSettings;
  onSettingsChange: (settings: GameSettings) => void;
}

export interface GameSettings {
  questionsPerGame: number;
  timerDuration: number;
  unlockThreshold: number; 
}

export const SettingsPage = ({ settings, onSettingsChange }: SettingsPageProps) => {
  const updateSetting = <K extends keyof GameSettings>(key: K, value: GameSettings[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-r from-sky-500 to-purple-600 p-4 rounded-full">
              <Settings className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Settings</h1>
              <p className="text-lg text-gray-600 mt-2">Customize your game experience</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Trophy className="text-sky-600" size={28} />
            Game Settings
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Questions Per Game
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[5, 10, 15, 20].map((count) => (
                <button
                  key={count}
                  onClick={() => updateSetting('questionsPerGame', count)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                    settings.questionsPerGame === count
                      ? 'bg-sky-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Timer Duration (seconds per question)
            </label>
            <div className="grid grid-cols-5 gap-3">
              {[5, 10, 15, 20, 0].map((duration) => (
                <button
                  key={duration}
                  onClick={() => updateSetting('timerDuration', duration)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                    settings.timerDuration === duration
                      ? 'bg-sky-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {duration === 0 ? 'Off' : `${duration}s`}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Minimum Points to Unlock Next Level
            </label>
            <div className="grid grid-cols-5 gap-3">
              {[1000, 1500, 2000, 2500, 3000].map((threshold) => (
                <button
                  key={threshold}
                  onClick={() => updateSetting('unlockThreshold', threshold)}
                  className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                    settings.unlockThreshold === threshold
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {threshold.toLocaleString()}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Players must earn this many points to unlock the next difficulty level
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
