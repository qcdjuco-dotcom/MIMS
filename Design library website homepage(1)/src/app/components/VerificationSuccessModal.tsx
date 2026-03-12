import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

interface VerificationSuccessModalProps {
  isOpen: boolean;
  onProceedToLibrary: () => void;
}

export function VerificationSuccessModal({ isOpen, onProceedToLibrary }: VerificationSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="bg-[#1A1A1A] border border-gray-800 rounded-2xl shadow-2xl p-12 max-w-md w-full text-center"
      >
        {/* Success Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: 'spring', bounce: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="w-32 h-32 bg-[#2ECC71]/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-20 h-20 text-[#2ECC71]" strokeWidth={2.5} />
            </div>
            {/* Pulsing Ring */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-[#2ECC71]/30 rounded-full"
            />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">Verification Complete!</h2>
          <p className="text-gray-400 mb-8">
            Your account has been successfully verified. You're all set to explore the manga universe.
          </p>

          {/* Proceed Button */}
          <button
            onClick={onProceedToLibrary}
            className="w-full py-4 bg-[#2ECC71] text-white font-semibold rounded-xl hover:bg-[#27ae60] transition-all duration-300 shadow-lg hover:shadow-[#2ECC71]/50 hover:scale-105"
          >
            Proceed to Library
          </button>
        </motion.div>

        {/* Confetti Effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -20, x: Math.random() * 400, opacity: 1 }}
              animate={{
                y: 600,
                rotate: Math.random() * 360,
                opacity: 0
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 0.5,
                ease: 'easeOut'
              }}
              className="absolute w-2 h-2 bg-[#2ECC71] rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
