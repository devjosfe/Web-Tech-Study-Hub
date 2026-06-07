
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopicData } from '../types';

interface NotesViewerProps {
  data: TopicData;
}

const CodeBlock: React.FC<{ code: string; language?: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative group mt-6 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
    >
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/80 backdrop-blur-sm border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70"></span>
          </div>
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest ml-2">{language || 'code'}</span>
        </div>
        <motion.button
          onClick={copyToClipboard}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-700/50"
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-1.5 text-green-400"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                Copy
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      <pre className="p-5 overflow-x-auto text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <code className="font-mono text-slate-200">
          {code}
        </code>
      </pre>
    </motion.div>
  );
};



const NotesViewer: React.FC<NotesViewerProps> = ({ data }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(new Set([0]));
  const [isFocused, setIsFocused] = useState(false);

  const filteredSections = useMemo(() => {
    if (!searchQuery) return data.sections.map((section, originalIndex) => ({ ...section, originalIndex }));

    return data.sections
      .map((section, originalIndex) => ({ ...section, originalIndex }))
      .filter(section =>
        section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.content.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
      );
  }, [data.sections, searchQuery]);

  const toggleExpand = (index: number) => {
    setExpandedIndices(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedIndices(new Set(filteredSections.map(s => s.originalIndex)));
  };

  const collapseAll = () => {
    setExpandedIndices(new Set());
  };



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 relative">
      {/* Background decorations */}
      <div className="absolute top-40 -left-32 w-64 h-64 bg-indigo-300 dark:bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-10 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-40 -right-32 w-64 h-64 bg-violet-300 dark:bg-violet-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-10 animate-blob animation-delay-2000 pointer-events-none"></div>

      <motion.div
        key={data.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header Section */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            {/* Animated Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-indigo-50 via-violet-50 to-pink-50 dark:from-indigo-950/50 dark:via-violet-950/50 dark:to-slate-900 border border-indigo-100/50 dark:border-indigo-800/30 p-8 md:p-10">
              {/* Animated floating shapes in banner */}
              <div className="absolute top-4 right-8 w-3 h-3 bg-indigo-400/20 dark:bg-indigo-400/10 rounded-full animate-float"></div>
              <div className="absolute top-12 right-24 w-2 h-2 bg-violet-400/30 dark:bg-violet-400/10 rounded-full animate-float-slow"></div>
              <div className="absolute bottom-6 right-16 w-4 h-4 bg-pink-400/20 dark:bg-pink-400/10 rounded-full animate-float-delayed"></div>

              {/* Spinning ring decoration */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-indigo-200/20 dark:border-indigo-700/10 rounded-full animate-spin-slow"></div>

              <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    {data.icon && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                        className="p-2.5 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700"
                      >
                        {data.icon}
                      </motion.div>
                    )}
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="inline-flex items-center gap-1.5 py-1 px-3 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-bold tracking-wider uppercase border border-indigo-200 dark:border-indigo-800"
                    >
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      {data.name} Guide
                    </motion.span>
                  </div>
                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight"
                  >
                    {data.fullTitle}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-3 text-slate-500 dark:text-slate-400 text-sm"
                  >
                    {data.sections.length} topics covered • Expert-curated content
                  </motion.p>
                </div>

                {/* Animated topic icon — uses the exact SVG from data.icon */}
                {data.icon && (
                  <motion.div
                    animate={{
                      y: [-5, 5, -5],
                      rotate: [0, 3, -3, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="hidden md:flex items-center justify-center drop-shadow-lg [&>svg]:w-20 [&>svg]:h-20"
                  >
                    {data.icon}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Controls row */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              {/* Search Bar with animated glow */}
              <motion.div
                className="relative group flex-grow"
                animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {/* Glow effect */}
                {isFocused && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-violet-500/20 rounded-2xl blur-sm"
                  ></motion.div>
                )}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <motion.svg
                      animate={isFocused ? { scale: 1.1, rotate: -10 } : { scale: 1, rotate: 0 }}
                      className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </motion.svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search questions, topics, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="block w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all shadow-sm hover:shadow-md"
                  />
                  <AnimatePresence>
                    {searchQuery && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setSearchQuery('')}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Expand/Collapse buttons */}
              <div className="flex gap-2 flex-shrink-0">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={expandAll}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all shadow-sm"
                >
                  Expand All
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={collapseAll}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all shadow-sm"
                >
                  Collapse All
                </motion.button>
              </div>
            </div>

            {/* Results counter */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden"
                >
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Found <span className="font-bold text-indigo-600 dark:text-indigo-400">{filteredSections.length}</span> result{filteredSections.length !== 1 ? 's' : ''} for "<span className="font-medium">{searchQuery}</span>"
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Content List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <AnimatePresence mode='popLayout'>
            {filteredSections.length > 0 ? (
              filteredSections.map((section, idx) => {
                const isExpanded = expandedIndices.has(section.originalIndex);

                return (
                  <motion.div
                    layout
                    variants={itemVariants}
                    exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                    key={section.originalIndex}
                    whileHover={!isExpanded ? { x: 4, transition: { duration: 0.15 } } : {}}
                    className={`group bg-white dark:bg-slate-800 rounded-2xl border transition-all duration-300 overflow-hidden ${isExpanded
                      ? 'border-indigo-200 dark:border-indigo-800/50 shadow-xl shadow-indigo-100/50 dark:shadow-indigo-900/20 ring-1 ring-indigo-500/10'
                      : 'border-slate-200 dark:border-slate-700 shadow-sm hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md'
                      }`}
                  >
                    <div
                      onClick={() => toggleExpand(section.originalIndex)}
                      className="p-5 flex items-start gap-4 cursor-pointer select-none"
                    >
                      {/* Number badge */}
                      <motion.div
                        animate={isExpanded ? { scale: 1.1, rotate: 0 } : { scale: 1, rotate: 0 }}
                        className={`flex-shrink-0 w-8 h-8 mt-0.5 rounded-xl flex items-center justify-center transition-all font-bold text-sm ${isExpanded
                          ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                          : 'bg-slate-100 dark:bg-slate-700/50 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-600'
                          }`}
                      >
                        {idx + 1}
                      </motion.div>

                      {/* Title */}
                      <div className="flex-grow pt-0.5">
                        <h3 className={`text-lg font-bold transition-colors ${isExpanded ? 'text-indigo-900 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-400'
                          }`}>
                          {section.title}
                        </h3>
                        {!isExpanded && section.content[0] && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-sm text-slate-400 dark:text-slate-500 mt-1 line-clamp-1"
                          >
                            {section.content[0].substring(0, 100)}...
                          </motion.p>
                        )}
                      </div>

                      {/* Expand Icon */}
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isExpanded
                          ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-400 group-hover:bg-slate-100 dark:group-hover:bg-slate-700'
                          }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
                        >
                          <div className="px-5 pb-8 pl-[4rem] border-t border-slate-100/80 dark:border-slate-700/50 pt-5">
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.15 }}
                              className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed"
                            >
                              {section.content.map((p, pIdx) => (
                                <motion.p
                                  key={pIdx}
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.1 + pIdx * 0.05, duration: 0.3 }}
                                  className="text-base"
                                >
                                  {p}
                                </motion.p>
                              ))}
                            </motion.div>
                            {section.code && (
                              <div className="mt-6">
                                <CodeBlock code={section.code} language={section.language} />
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block text-6xl mb-4"
                >
                  🔍
                </motion.div>
                <h3 className="text-slate-900 dark:text-white font-semibold text-lg mb-1">No matches found</h3>
                <p className="text-slate-500 dark:text-slate-400">Try adjusting your search terms</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSearchQuery('')}
                  className="mt-4 px-5 py-2 text-sm bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors border border-indigo-100 dark:border-indigo-800"
                >
                  Clear Search
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Scroll to top floating hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-slate-400 dark:text-slate-600">
            {filteredSections.length > 0 && `Showing ${filteredSections.length} of ${data.sections.length} topics`}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotesViewer;
