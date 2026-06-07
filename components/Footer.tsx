
import React from 'react';

const Footer: React.FC<{ onNavClick: (id: string) => void }> = ({ onNavClick }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
                <span className="text-white font-bold">W</span>
              </div>
              <span className="text-white text-xl font-bold">WebTech Hub</span>
            </div>
            <p className="max-w-xs text-sm">
              Your comprehensive guide to mastering modern web technologies. From the basics of HTML to advanced JavaScript concepts.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavClick('home')} className="hover:text-indigo-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavClick('about')} className="hover:text-indigo-400 transition-colors">About Us</button></li>
              <li><button onClick={() => onNavClick('contact')} className="hover:text-indigo-400 transition-colors">Contact Us</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavClick('html')} className="hover:text-indigo-400 transition-colors">HTML Notes</button></li>
              <li><button onClick={() => onNavClick('css')} className="hover:text-indigo-400 transition-colors">CSS Notes</button></li>
              <li><button onClick={() => onNavClick('js')} className="hover:text-indigo-400 transition-colors">JavaScript Notes</button></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} WebTech Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
