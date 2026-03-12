import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface MangaLandingPageProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export function MangaLandingPage({ onLoginClick, onRegisterClick }: MangaLandingPageProps) {
  return (
    <motion.div
      initial={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen bg-black"
    >
      {/* Hero Section */}
      <section className="relative py-32 px-8 min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#2ECC71_1px,transparent_1px),linear-gradient(to_bottom,#2ECC71_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-transparent"></div>

        <div className="max-w-[1440px] mx-auto w-full flex items-center gap-16 relative z-10">
          {/* Left side - Text (60%) */}
          <div className="flex-[6]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="px-4 py-2 bg-[#2ECC71]/20 text-[#2ECC71] rounded-full text-sm font-semibold border border-[#2ECC71]">
                MIMS Project
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-7xl leading-tight text-white mb-6 font-bold"
            >
              Your Entire Manga Universe,{' '}
              <span className="text-[#2ECC71]">Centralized</span> and{' '}
              <span className="text-[#2ECC71]">Ad-Free</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl text-gray-300 leading-relaxed mb-12 max-w-2xl"
            >
              Access thousands of manga series aggregated from multiple sources. 
              Track your progress, discover new titles, and enjoy an uninterrupted 
              reading experience—all in one place.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex gap-6"
            >
              <button
                onClick={onLoginClick}
                className="px-10 py-5 bg-[#2ECC71] text-white text-lg font-semibold rounded-2xl hover:bg-[#27ae60] hover:scale-105 transition-all duration-300 shadow-2xl shadow-[#2ECC71]/30"
              >
                Login to Enter Library
              </button>
              <button
                onClick={onRegisterClick}
                className="px-10 py-5 bg-transparent border-2 border-[#2ECC71] text-[#2ECC71] text-lg font-semibold rounded-2xl hover:bg-[#2ECC71] hover:text-white transition-all duration-300"
              >
                Create Account
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex gap-12 mt-16"
            >
              <div>
                <div className="text-4xl font-bold text-[#2ECC71] mb-1">10,000+</div>
                <div className="text-gray-400">Manga Series</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2ECC71] mb-1">5,000+</div>
                <div className="text-gray-400">Active Readers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#2ECC71] mb-1">100%</div>
                <div className="text-gray-400">Ad-Free</div>
              </div>
            </motion.div>
          </div>

          {/* Right side - Manga Collage (40%) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-[4] relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="aspect-[2/3] rounded-2xl overflow-hidden border-2 border-[#2ECC71] shadow-xl"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Manga cover 1"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="aspect-[2/3] rounded-2xl overflow-hidden border-2 border-gray-700 shadow-xl mt-8"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW5nYSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Manga cover 2"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute -bottom-6 -left-6 bg-[#2ECC71] text-white px-6 py-3 rounded-2xl shadow-2xl"
            >
              <div className="text-2xl font-bold">No Ads</div>
              <div className="text-sm opacity-90">Pure Reading</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 px-8 bg-gradient-to-b from-black to-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-3 gap-8"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">🎯</div>
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Multi-Source Aggregation</h3>
              <p className="text-gray-400">
                Access manga from multiple trusted sources, all in one centralized platform
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">📊</div>
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Progress Tracking</h3>
              <p className="text-gray-400">
                Never lose your place with automatic chapter progress tracking
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="text-center p-8"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">⚡</div>
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Auto-Indexing</h3>
              <p className="text-gray-400">
                New chapters are automatically detected and added to your library
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
