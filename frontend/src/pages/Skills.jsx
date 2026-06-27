import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../data/portfolioData';

const categories = [
  { id: 'frontend', label: 'Frontend', icon: '🎨', color: 'from-blue-400 to-blue-600' },
  { id: 'backend', label: 'Backend', icon: '⚙️', color: 'from-primary-400 to-primary-600' },
  { id: 'database', label: 'Database', icon: '🗄️', color: 'from-green-400 to-emerald-600' },
  { id: 'tools', label: 'Tools', icon: '🛠️', color: 'from-amber-400 to-amber-600' },
];

export default function Skills() {
  return (
    <>
      <SEO title="Skills" description="Technical skills and technologies I work with." />

      <section className="min-h-screen pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="section-title">Skills & Technologies</h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Technologies I've been working with recently
            </p>
          </motion.div>

          {categories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-lg shadow-lg`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{category.label}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skillsData[category.id].map((skill, index) => (
                  <SkillCard key={skill.name} name={skill.name} level={skill.level} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
