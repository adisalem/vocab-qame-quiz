import { useState } from 'react';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';

interface ForgotPasswordProps {
  onResetRequest: (email: string) => void;
  onBackToLogin: () => void;
}

export const ForgotPassword = ({ onResetRequest, onBackToLogin }: ForgotPasswordProps) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateEmail()) {
      onResetRequest(email.trim());
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Mail className="text-green-600" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Check Your Email</h1>
            <p className="text-gray-600 mb-6">
              We've sent a password reset link to:
            </p>
            <p className="text-sky-600 font-semibold mb-6">{email}</p>
            <p className="text-gray-600 text-sm mb-8">
              Please check your email and click on the link to reset your password.
              If you don't see the email, check your spam folder.
            </p>
            <button
              onClick={onBackToLogin}
              className="w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-sky-600 hover:to-purple-700 transform transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              Back to Log In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <button
          onClick={onBackToLogin}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Log In</span>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-sky-500 to-purple-600 rounded-full mb-4">
            <KeyRound className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Forgot Password</h1>
          <p className="text-gray-600">
            Enter your email address to receive a link to reset your password
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  error
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:border-sky-500 focus:ring-sky-200'
                }`}
              />
            </div>
            {error && (
              <p className="text-red-600 text-sm mt-1">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-sky-600 hover:to-purple-700 transform transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            Reset Password
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Remember your password?{' '}
            <button
              onClick={onBackToLogin}
              className="text-sky-600 font-semibold hover:text-sky-700 transition-colors"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
