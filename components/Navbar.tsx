
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <i className="fas fa-brain text-white text-xl"></i>
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">Lumina<span className="text-indigo-600">AI</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Features</a>
          <a href="#demo" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Try Demo</a>
          <a href="#testimonials" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Success Stories</a>
          <a href="#pricing" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Pricing</a>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button className="px-5 py-2 text-slate-700 font-semibold hover:text-indigo-600 transition-colors">
            Log In
          </button>
          <button className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 shadow-indigo-200 shadow-lg transform hover:-translate-y-0.5 transition-all">
            Sign Up Free
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass shadow-xl border-t border-slate-100 p-6 flex flex-col space-y-4">
          <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-slate-700 font-medium">Features</a>
          <a href="#demo" onClick={() => setIsMenuOpen(false)} className="text-slate-700 font-medium">Try Demo</a>
          <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="text-slate-700 font-medium">Testimonials</a>
          <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-slate-700 font-medium">Pricing</a>
          <hr className="border-slate-200" />
          <button className="w-full py-3 text-slate-700 font-semibold border border-slate-200 rounded-xl">Log In</button>
          <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200">Sign Up Free</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
