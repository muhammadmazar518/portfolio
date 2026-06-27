import { motion } from 'framer-motion';

const typeConfig = {
  education: { icon: '🎓', color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  experience: { icon: '💼', color: 'from-primary-400 to-primary-600', bg: 'bg-primary-50 dark:bg-primary-900/20' },
  certification: { icon: '🏆', color: 'from-amber-400 to-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
};

export default function TimelineItem({ item, index }) {
  const config = typeConfig[item.type] || typeConfig.experience;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`flex items-center gap-4 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <div className={`glass-card ${config.bg} ${!isLeft ? 'md:ml-auto' : 'md:mr-auto'} md:max-w-lg`}>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${config.color} mb-3`}>
            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
          </span>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{item.title}</h3>
          <p className="text-primary-500 font-medium text-sm">{item.organization}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-2">{item.location} | {item.period}</p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{item.description}</p>
          {item.achievements && (
            <ul className="space-y-1">
              {item.achievements.map((ach, i) => (
                <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                  {ach}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="hidden md:flex flex-col items-center">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${config.color} flex items-center justify-center text-xl shadow-lg z-10`}>
          {config.icon}
        </div>
        <div className="w-0.5 h-full bg-gradient-to-b from-transparent via-primary-500 to-transparent absolute" />
      </div>

      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}
