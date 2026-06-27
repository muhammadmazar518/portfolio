import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedCounter from '../components/AnimatedCounter';
import { personalInfo, aboutData } from '../data/portfolioData';
import { useProfilePhoto } from '../hooks/useProfilePhoto';

export default function About() {
  const { displaySrc, fileRef, handlePhotoChange, triggerUpload } = useProfilePhoto();
  return (
    <>
      <SEO title="About Me" description="Learn more about my background, skills, and experience." />

      <section className="min-h-screen pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="section-title">About Me</h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get to know me better
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative inline-block">
                <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl gradient-bg p-1">
                  <div className="w-full h-full rounded-2xl bg-dark-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={displaySrc}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <input ref={fileRef} type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                <div
                  onClick={triggerUpload}
                  className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer flex items-center justify-center text-white text-lg shadow-lg transition-all hover:scale-110 border-2 border-dark-950"
                >
                  📷
                </div>
                
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                {aboutData.summary}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {aboutData.goals}
              </p>
              <div className="flex gap-4">
                <a href={personalInfo.resumeUrl} download className="btn-primary">
                  Download CV
                </a>
                <a href={`mailto:${personalInfo.email}`} className="btn-outline">
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {aboutData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card text-center"
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
