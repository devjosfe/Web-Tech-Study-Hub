
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Counter animation hook
const useCountUp = (end: number, duration: number = 2000, startOnView: boolean = true) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const start = () => {
    if (hasStarted) return;
    setHasStarted(true);
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  return { count, start };
};

const About: React.FC = () => {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, margin: '-100px' });

  const learners = useCountUp(5000, 2000);
  const topics = useCountUp(50, 1500);

  useEffect(() => {
    if (isInView) {
      learners.start();
      topics.start();
    }
  }, [isInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full md:w-1/2"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

              {/* Animated GIF-style illustration using CSS */}
              <div className="relative rounded-3xl w-full aspect-[4/3] bg-gradient-to-br from-indigo-100 via-violet-50 to-pink-50 dark:from-indigo-950 dark:via-violet-950 dark:to-slate-900 shadow-2xl overflow-hidden flex items-center justify-center">
                {/* Floating official tech logos */}
                <div className="absolute inset-0">
                  {/* Official HTML5 logo */}
                  <motion.div
                    animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-8 left-8"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-12 h-12 drop-shadow-lg">
                      <path fill="#E44D26" d="M71 460L30 0h451l-41 460-185 52" />
                      <path fill="#F16529" d="M256 472l149-41 35-394H256" />
                      <path fill="#EBEBEB" d="M256 208H181l-5-58h80V94H109l2 19 18 204h127zm0 147l-1 0-63-17-4-45h-56l7 89 116 32 1 0z" />
                      <path fill="#FFF" d="M255 208v56h68l-7 78-61 17v58l113-31 2-23 14-156 2-19h-19zm0-114v56h137l2-19 3-37H255z" />
                    </svg>
                  </motion.div>
                  {/* Official JavaScript logo */}
                  <motion.div
                    animate={{ y: [10, -15, 10], rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                    className="absolute top-12 right-12"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 630" className="w-10 h-10 drop-shadow-lg">
                      <rect width="630" height="630" fill="#F7DF1E" />
                      <path d="M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 11-28.33 25.37 0 17.76 11 24.95 36.4 35.95l14.8 6.34c50.3 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-98.1 82.5-54.98 0-90.5-26.2-107.88-60.54zm-209.13 5.13c9.3 16.5 17.76 30.45 38.1 30.45 19.45 0 31.72-7.61 31.72-37.2v-201.3h59.2v202.1c0 61.3-35.94 89.2-88.4 89.2-47.4 0-74.85-24.53-88.81-54.075z" />
                    </svg>
                  </motion.div>
                  {/* Official CSS3 logo */}
                  <motion.div
                    animate={{ y: [-8, 12, -8], x: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    className="absolute bottom-16 left-16"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-10 h-10 drop-shadow-lg">
                      <path fill="#264DE4" d="M71 460L30 0h451l-41 460-185 52" />
                      <path fill="#2965F1" d="M256 472l149-41 35-394H256" />
                      <path fill="#EBEBEB" d="M256 208H181l-5-58h80V94H109l2 19 18 204h127zm0 147l-1 0-63-17-4-45h-56l7 89 116 32 1 0z" />
                      <path fill="#FFF" d="M255 208v56h68l-7 78-61 17v58l113-31 2-23 14-156 2-19h-19zm0-114v56h137l2-19 3-37H255z" />
                    </svg>
                  </motion.div>
                  {/* Code brackets icon */}
                  <motion.div
                    animate={{ y: [5, -10, 5], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                    className="absolute bottom-12 right-8"
                  >
                    <svg className="w-12 h-12 text-indigo-500 dark:text-indigo-400 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                    </svg>
                  </motion.div>
                </div>

                {/* Center content */}
                <div className="relative z-10 text-center p-8">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <svg className="w-16 h-16 mx-auto text-indigo-600 dark:text-indigo-400 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </motion.div>
                  <p className="text-lg font-bold text-indigo-700 dark:text-indigo-300 mt-3">Learn. Build. Grow.</p>
                </div>

                {/* Animated rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-indigo-200/30 dark:border-indigo-700/20 rounded-full animate-spin-slow"></div>
                  <div className="absolute w-64 h-64 border border-violet-200/20 dark:border-violet-700/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }}></div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <motion.h2 variants={itemVariants} className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4">Our Mission</motion.h2>
            <motion.h3 variants={itemVariants} className="text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              We empower students with clear, concise, and accessible web tech education.
            </motion.h3>
            <motion.p variants={itemVariants} className="text-slate-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
              In an era where the digital landscape evolves daily, staying grounded in core web technologies like HTML, CSS, and JS is crucial. We provide a platform that simplifies complex concepts into easy-to-digest notes, enabling everyone from beginners to pros to sharpen their skills.
            </motion.p>

            {/* Animated Stats */}
            <motion.div
              ref={statsRef}
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                className="p-4 bg-indigo-50 dark:bg-indigo-950/50 rounded-2xl border border-indigo-100 dark:border-indigo-800/50"
              >
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 text-3xl mb-1">
                  {learners.count.toLocaleString()}+
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Active Learners</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                className="p-4 bg-violet-50 dark:bg-violet-950/50 rounded-2xl border border-violet-100 dark:border-violet-800/50"
              >
                <h4 className="font-bold text-violet-600 dark:text-violet-400 text-3xl mb-1">
                  {topics.count}+
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Study Topics</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
