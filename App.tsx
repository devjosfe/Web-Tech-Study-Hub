
import React, { useState, Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './sections/Home';
import About from './sections/About';
import Contact from './sections/Contact';
import NotesViewer from './sections/NotesViewer';
import { HTML_NOTES, CSS_NOTES, JS_NOTES } from './data/notes';
import { ActiveTopic } from './types';

// Simplified lazy loading for demonstration
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
);

const App: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<ActiveTopic>('home');

  const handleNavClick = (topic: string) => {
    setActiveTopic(topic as ActiveTopic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeTopic) {
      case 'home':
        return (
          <>
            <Home onStartClick={() => handleNavClick('html')} />
            <About />
            <Contact />
          </>
        );
      case 'about':
        return (
          <div className="pt-20">
            <About />
          </div>
        );
      case 'html':
        return <NotesViewer data={HTML_NOTES} />;
      case 'css':
        return <NotesViewer data={CSS_NOTES} />;
      case 'js':
        return <NotesViewer data={JS_NOTES} />;
      case 'contact':
        return <div className="pt-20"><Contact /></div>;
      default:
        return <Home onStartClick={() => handleNavClick('html')} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen selection:bg-indigo-100 selection:text-indigo-900 dark:bg-slate-900 dark:text-slate-100 dark:selection:bg-indigo-900 dark:selection:text-indigo-100 transition-colors duration-300">
        <Navbar onNavClick={handleNavClick} activeTopic={activeTopic} />

        <main className="flex-grow pt-16">
          <Suspense fallback={<LoadingSpinner />}>
            {renderContent()}
          </Suspense>
        </main>

        <Footer onNavClick={handleNavClick} />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
};

export default App;
