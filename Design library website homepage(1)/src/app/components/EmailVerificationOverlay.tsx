import { Mail, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface EmailVerificationOverlayProps {
  email: string;
  onBackToLogin: () => void;
}

export function EmailVerificationOverlay({ email, onBackToLogin }: EmailVerificationOverlayProps) {
  const [isResending, setIsResending] = useState(false);

  const handleResend = () => {
    setIsResending(true);
    setTimeout(() => setIsResending(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 bg-[#1A1A1A] rounded-2xl flex flex-col items-center justify-center p-8 z-10"
    >
      {/* Envelope Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
        className="mb-8"
      >
        <div className="w-32 h-32 bg-[#2ECC71]/20 rounded-full flex items-center justify-center relative">
          <div className="absolute inset-0 bg-[#2ECC71]/20 rounded-full animate-ping"></div>
          <Mail className="w-16 h-16 text-[#2ECC71] relative z-10" />
        </div>
      </motion.div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Check Your Inbox</h2>
        <p className="text-gray-400 mb-2">
          We've sent a verification link to:
        </p>
        <p className="text-[#2ECC71] font-semibold text-lg mb-6">
          {email}
        </p>
        <p className="text-gray-500 text-sm max-w-md">
          Click the link in the email to verify your account and start your ad-free manga experience.
        </p>
      </motion.div>

      {/* Resend Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        onClick={handleResend}
        disabled={isResending}
        className="px-8 py-3 bg-[#2ECC71] text-white font-semibold rounded-xl hover:bg-[#27ae60] transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mb-4"
      >
        {isResending ? 'Sending...' : 'Resend Link'}
      </motion.button>

      {/* Back to Login */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        onClick={onBackToLogin}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2ECC71] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Login</span>
      </motion.button>

      {/* Helper Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="text-gray-600 text-xs mt-8"
      >
        Didn't receive the email? Check your spam folder.
      </motion.p>
    </motion.div>
  );
}
