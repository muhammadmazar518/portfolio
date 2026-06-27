import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SkillCard({ name, level, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const getLevelColor = (level) => {
    if (level >= 90) return 'from-green-400 to-emerald-500';
    if (level >= 75) return 'from-primary-400 to-primary-600';
    if (level >= 60) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card group"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 dark:text-white">{name}</h3>
        <span className="text-sm font-medium text-primary-500">{level}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 dark:bg-dark-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${getLevelColor(level)} relative`}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
        </motion.div>
      </div>
    </motion.div>
  );
}
