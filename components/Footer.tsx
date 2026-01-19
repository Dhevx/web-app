
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <i className="fas fa-brain text-sm"></i>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Lumina<span className="text-indigo-600">AI</span></span>
            </div>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Making world-class personalized education accessible to every student on the planet.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-all">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-all">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-all">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-slate-900 mb-6">Product</h5>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-all">Features</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">How it Works</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">Success Stories</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Resources</h5>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-all">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">Curriculum Guide</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-all">Terms & Privacy</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Join our Newsletter</h5>
            <p className="text-slate-500 mb-4">Get the latest on AI in education.</p>
            <form className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
              />
              <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all">
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm">
          <p>© 2024 Lumina AI Tutoring Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-600 transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600 transition-all">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600 transition-all">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
