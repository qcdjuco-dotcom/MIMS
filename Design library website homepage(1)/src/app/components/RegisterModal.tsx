import { X, Mail, Lock, User } from 'lucide-react';
import { useState } from 'react';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function RegisterModal({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) {
  const [isRobot, setIsRobot] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* Title */}
        <h2 className="text-3xl mb-8 font-bold text-gray-900">Register</h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name field */}
          <div className="relative">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800 pr-10"
              required
            />
            <User className="absolute right-0 bottom-2 w-5 h-5 text-gray-400" />
          </div>

          {/* Email field */}
          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800 pr-10"
              required
            />
            <Mail className="absolute right-0 bottom-2 w-5 h-5 text-gray-400" />
          </div>

          {/* Password field */}
          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800 pr-10"
              required
            />
            <Lock className="absolute right-0 bottom-2 w-5 h-5 text-gray-400" />
          </div>

          {/* Confirm Password field */}
          <div className="relative">
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800 pr-10"
              required
            />
            <Lock className="absolute right-0 bottom-2 w-5 h-5 text-gray-400" />
          </div>

          {/* reCAPTCHA */}
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isRobot}
                onChange={(e) => setIsRobot(e.target.checked)}
                className="w-5 h-5 accent-[#2ECC71]"
              />
              <span className="text-sm text-gray-700">I'm not a robot</span>
              <div className="ml-auto">
                <svg viewBox="0 0 24 24" className="w-8 h-8">
                  <path
                    fill="#4285f4"
                    d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z"
                  />
                  <path
                    fill="#fff"
                    d="M7 11h2v6H7zm4-4h2v10h-2zm4 2h2v8h-2z"
                  />
                </svg>
              </div>
            </label>
            <p className="text-xs text-gray-500">
              reCAPTCHA{' '}
              <a href="#" className="hover:underline">
                Privacy
              </a>{' '}
              -{' '}
              <a href="#" className="hover:underline">
                Terms
              </a>
            </p>
          </div>

          {/* Register button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition-colors"
          >
            Create Account
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-[#2ECC71] hover:underline"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
