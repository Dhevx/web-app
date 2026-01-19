
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
              <span>Personalized Learning Redefined</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Unlock Your Potential with <span className="gradient-text">AI-Powered</span> Mentorship
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl">
              Meet Lumina, the AI tutor that understands exactly how you learn. From calculus to creative writing, get 24/7 personalized guidance that adapts to your pace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 transform hover:-translate-y-1 transition-all">
                Start Learning Free
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 text-lg font-bold rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-sm transition-all flex items-center justify-center">
                <i className="fas fa-play-circle mr-2 text-indigo-600"></i>
                See How It Works
              </button>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i} 
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm" 
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                  />
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-slate-900">50k+</span> students already learning smarter
              </p>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200/50 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/seed/tutor/800/600" 
                alt="AI Tutoring Session" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl shadow-lg animate-bounce-slow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                    <i className="fas fa-check"></i>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Concept Mastered!</p>
                    <p className="text-xs text-slate-600 italic">"Quantum mechanics finally makes sense now."</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
