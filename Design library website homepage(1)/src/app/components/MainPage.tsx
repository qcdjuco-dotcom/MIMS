import { motion } from 'motion/react';
import { RecentlyUpdated } from './RecentlyUpdated';

export function MainPage() {
  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen bg-gray-50"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <RecentlyUpdated />
      </motion.div>
    </motion.div>
  );
}