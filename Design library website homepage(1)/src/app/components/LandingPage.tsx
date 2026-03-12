import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface LandingPageProps {
  onBrowseClick: () => void;
}

export function LandingPage({ onBrowseClick }: LandingPageProps) {
  return (
    <motion.div
      initial={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#2ECC71] to-[#1A3C34] py-32 px-8 min-h-[calc(100vh-80px)] flex items-center">
        <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between gap-16">
          {/* Left side - Text (60%) */}
          <div className="flex-[6]">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-7xl leading-tight text-white mb-6 font-bold"
            >
              Find the books you need with ease
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-white/90 leading-relaxed mb-12"
            >
              Access thousands of academic resources and fiction favorites in one curated archive.
            </motion.p>
            
            {/* Browse Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              onClick={onBrowseClick}
              className="px-12 py-5 bg-white text-[#1A3C34] text-lg font-semibold rounded-2xl hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Browse Library
            </motion.button>
          </div>

          {/* Right side - Image (40%) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-[4] flex justify-center"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1656266724376-d8c5afed26d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFja2VkJTIwYm9va3MlMjBpbGx1c3RyYXRpb24lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzA4Njc3MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Stacked books illustration"
              className="w-full max-w-md h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
