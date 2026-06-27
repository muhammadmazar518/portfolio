import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-gray-200 dark:border-dark-700 border-t-primary-500 rounded-full mx-auto mb-4"
        />
        <p className="text-gray-500 dark:text-gray-400 font-medium">Loading...</p>
      </div>
    </div>
  );
}
