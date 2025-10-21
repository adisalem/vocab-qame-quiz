import { BookOpen, Target, Trophy, Clock, User, GraduationCap } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gradient-to-r from-sky-500 to-purple-600 p-4 rounded-full">
              <BookOpen className="text-white" size={40} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                English Vocabulary Quiz Game
              </h1>
              <p className="text-lg text-gray-600 mt-2">
                Enhance your English vocabulary skills through interactive gameplay
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
            <GraduationCap className="text-sky-600" size={32} />
            About This Application
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The English Vocabulary Quiz Game is an interactive web application designed to help users 
            of all levels improve their English vocabulary through engaging, game-based learning. Whether 
            you're a student preparing for exams, a professional enhancing your communication skills, or 
            simply someone who loves words, this app provides an effective and enjoyable way to expand 
            your vocabulary.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our platform combines proven educational techniques with modern web technology to create 
            a seamless learning experience. Track your progress, compete with yourself to beat your 
            best scores, and discover new words in a stress-free, interactive environment.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="bg-sky-100 p-3 rounded-lg h-fit">
                <Target className="text-sky-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Multiple Difficulty Levels
                </h3>
                <p className="text-gray-600">
                  Choose from Easy, Medium, and Hard difficulty levels to match your skill level 
                  and progressively challenge yourself.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-purple-100 p-3 rounded-lg h-fit">
                <Clock className="text-purple-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Customizable Timer
                </h3>
                <p className="text-gray-600">
                  Adjust the timer settings to match your pace. Practice with more time or 
                  challenge yourself with faster rounds.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-green-100 p-3 rounded-lg h-fit">
                <Trophy className="text-green-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Score Tracking & Leaderboard
                </h3>
                <p className="text-gray-600">
                  Track your performance with detailed scoring, personal best records, and compete 
                  on the leaderboard to see how you rank against other players.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-pink-100 p-3 rounded-lg h-fit">
                <BookOpen className="text-pink-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Answer Review
                </h3>
                <p className="text-gray-600">
                  Review your answers after each quiz to learn from mistakes and understand 
                  the correct meanings of words.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-yellow-100 p-3 rounded-lg h-fit">
                <User className="text-yellow-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  User Profiles & Statistics
                </h3>
                <p className="text-gray-600">
                  Create your personal profile to track game statistics, view your progress 
                  history, and manage your account settings.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-indigo-100 p-3 rounded-lg h-fit">
                <GraduationCap className="text-indigo-600" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Instant Feedback & Learning
                </h3>
                <p className="text-gray-600">
                  Get immediate feedback on your answers with detailed explanations to enhance 
                  your learning and retention of new vocabulary.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Play</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                1
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Create an Account:</span> Sign up for free to save 
                your progress, track your improvement, and compete on the leaderboard.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                2
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Select Difficulty:</span> Choose your preferred 
                difficulty level (Easy, Medium, or Hard) based on your current vocabulary level.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                3
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Answer Questions:</span> Read each word carefully and 
                select the best matching synonym or definition from the four options provided.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                4
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Beat the Timer:</span> Answer within the time limit 
                to maximize your score. You can customize the timer duration in settings.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                5
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Review & Learn:</span> After completing the quiz, 
                review your answers to understand any mistakes and learn the correct meanings.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-sky-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                6
              </div>
              <p className="text-gray-700 pt-1">
                <span className="font-semibold">Track Progress:</span> View your statistics, check 
                the leaderboard, and try again to beat your personal best!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Our App?</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-l-4 border-sky-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-2">For Learners</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Free and accessible anytime</li>
                <li>• Adaptive difficulty levels</li>
                <li>• Track your improvement</li>
                <li>• Learn at your own pace</li>
              </ul>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-2">For Educators</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Extensive question database</li>
                <li>• Progress monitoring</li>
                <li>• Engaging learning tool</li>
                <li>• No setup required</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-600 to-purple-600 rounded-xl shadow-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Start Your Vocabulary Journey Today!</h2>
          <p className="text-lg mb-6">
            Join thousands of users improving their English vocabulary through interactive learning
          </p>
          <p className="text-sky-100 mb-6">
            Sign up now and unlock your full potential with our comprehensive vocabulary quiz platform
          </p>
          <div className="mt-6 pt-6 border-t border-sky-400">
            <p className="text-sm text-sky-100">
              © 2025 English Vocabulary Quiz Game. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
