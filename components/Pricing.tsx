
import React from 'react';

const Pricing: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-3">Simple Pricing</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Invest in your future</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your learning journey. Start for free, upgrade when you're ready for mastery.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Plan */}
          <div className="p-8 rounded-3xl border border-slate-100 flex flex-col hover:shadow-xl transition-all">
            <h4 className="text-xl font-bold mb-2">Free Starter</h4>
            <div className="flex items-baseline mb-6">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-slate-500 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> 20 questions per day</li>
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> Basic explanations</li>
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> All subjects included</li>
              <li className="flex items-center text-slate-400 line-through"><i className="fas fa-times mr-3"></i> Personalized curriculum</li>
            </ul>
            <button className="w-full py-4 border-2 border-indigo-600 text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all">
              Get Started
            </button>
          </div>

          {/* Pro Plan */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col shadow-2xl shadow-indigo-200 transform md:-translate-y-4 border-4 border-indigo-600 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-tighter px-4 py-1 rotate-45 translate-x-3 translate-y-3">Popular</div>
            <h4 className="text-xl font-bold mb-2">Lumina Pro</h4>
            <div className="flex items-baseline mb-6">
              <span className="text-4xl font-bold">$19</span>
              <span className="text-slate-400 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1 text-slate-300">
              <li className="flex items-center"><i className="fas fa-check text-indigo-400 mr-3"></i> Unlimited questions</li>
              <li className="flex items-center"><i className="fas fa-check text-indigo-400 mr-3"></i> Priority AI processing</li>
              <li className="flex items-center"><i className="fas fa-check text-indigo-400 mr-3"></i> Personalized learning paths</li>
              <li className="flex items-center"><i className="fas fa-check text-indigo-400 mr-3"></i> Voice & image interaction</li>
              <li className="flex items-center"><i className="fas fa-check text-indigo-400 mr-3"></i> Monthly progress reports</li>
            </ul>
            <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all">
              Start 7-Day Free Trial
            </button>
          </div>

          {/* Student Plan */}
          <div className="p-8 rounded-3xl border border-slate-100 flex flex-col hover:shadow-xl transition-all">
            <h4 className="text-xl font-bold mb-2">Family Pack</h4>
            <div className="flex items-baseline mb-6">
              <span className="text-4xl font-bold">$39</span>
              <span className="text-slate-500 ml-2">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> Up to 5 profiles</li>
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> Parent oversight dashboard</li>
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> Offline study materials</li>
              <li className="flex items-center text-slate-600"><i className="fas fa-check text-green-500 mr-3"></i> Premium support</li>
            </ul>
            <button className="w-full py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-2xl hover:border-indigo-300 hover:bg-slate-50 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
