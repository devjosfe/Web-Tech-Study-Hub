
import React from 'react';
import { motion } from 'framer-motion';

const Home: React.FC<{ onStartClick: () => void }> = ({ onStartClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.5, delay: 0.4 + i * 0.15, ease: 'easeOut' }
    })
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-indigo-400 dark:bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-80 h-80 bg-violet-400 dark:bg-violet-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

      {/* Floating geometric shapes */}
      <div className="absolute top-32 right-1/4 w-4 h-4 bg-indigo-400/30 dark:bg-indigo-400/20 rounded-full animate-float"></div>
      <div className="absolute top-1/2 left-10 w-3 h-3 bg-violet-400/40 dark:bg-violet-400/20 rounded-sm rotate-45 animate-float-slow"></div>
      <div className="absolute bottom-32 right-20 w-5 h-5 bg-pink-400/30 dark:bg-pink-400/20 rounded-full animate-float-delayed"></div>
      <div className="absolute top-20 left-1/3 w-2 h-2 bg-indigo-500/40 dark:bg-indigo-400/20 rounded-full animate-float-delayed"></div>

      {/* Rotating ring decoration */}
      <div className="absolute top-1/4 right-10 w-24 h-24 border border-indigo-200/20 dark:border-indigo-500/10 rounded-full animate-spin-slow"></div>
      <div className="absolute bottom-1/4 left-10 w-16 h-16 border border-violet-200/20 dark:border-violet-500/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold border border-indigo-100 dark:border-indigo-800/50">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Free & Open Source
            </span>
          </motion.div>

          {/* Animated Heading */}
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Master the Web with <br />
            <span className="animate-gradient-text bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-600 dark:from-indigo-400 dark:via-violet-400 dark:to-pink-400">
              Structured Learning
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p variants={itemVariants} className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your one-stop destination for high-quality Web Technology notes. Explore HTML, CSS, and JavaScript with expert-curated content and examples.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              onClick={onStartClick}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-300/50 dark:hover:shadow-indigo-900/50 animate-pulse-glow w-full sm:w-auto"
            >
              🚀 Start Learning Now
            </motion.button>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-semibold rounded-2xl border border-indigo-100 dark:border-indigo-900 hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all w-full sm:w-auto"
            >
              Learn More ↓
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Animated Code Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 hidden md:block"
        >
          <div className="relative mx-auto max-w-xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="ml-2 text-xs text-slate-500 font-mono">index.html</span>
            </div>
            <div className="p-5 font-mono text-sm text-left leading-relaxed">
              <div><span className="text-pink-400">{'<'}</span><span className="text-red-400">h1</span> <span className="text-yellow-300">class</span><span className="text-slate-400">=</span><span className="text-green-400">"title"</span><span className="text-pink-400">{'>'}</span></div>
              <div className="pl-4"><span className="text-slate-200">Hello, </span><span className="text-indigo-400">World!</span><span className="animate-blink text-indigo-400">|</span></div>
              <div><span className="text-pink-400">{'</'}</span><span className="text-red-400">h1</span><span className="text-pink-400">{'>'}</span></div>
              <div className="mt-2"><span className="text-pink-400">{'<'}</span><span className="text-red-400">script</span><span className="text-pink-400">{'>'}</span></div>
              <div className="pl-4"><span className="text-violet-400">console</span><span className="text-slate-400">.</span><span className="text-yellow-300">log</span><span className="text-slate-400">(</span><span className="text-green-400">"Let's learn!"</span><span className="text-slate-400">);</span></div>
              <div><span className="text-pink-400">{'</'}</span><span className="text-red-400">script</span><span className="text-pink-400">{'>'}</span></div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Clean UI', icon: '✨', desc: 'Beautiful, distraction-free reading' },
            { label: 'Detailed Notes', icon: '📝', desc: 'Comprehensive & well-structured' },
            { label: 'Interactive Examples', icon: '🚀', desc: 'Learn by doing with live code' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-800/80 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm cursor-default group hover:shadow-xl hover:shadow-indigo-100/50 dark:hover:shadow-indigo-900/20 transition-shadow duration-300"
            >
              <motion.span
                className="text-4xl mb-3 block"
                animate={{ rotate: [0, -10, 10, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: idx * 0.5 }}
              >
                {item.icon}
              </motion.span>
              <span className="font-bold text-slate-800 dark:text-slate-200 text-lg block mb-1">{item.label}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
