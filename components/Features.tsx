
import React from 'react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    id: '1',
    title: 'Adaptive Learning Paths',
    description: 'Lumina analyzes your strengths and weaknesses in real-time to create a custom curriculum that evolves as you learn.',
    icon: 'fa-route',
  },
  {
    id: '2',
    title: 'Instant Socratic Feedback',
    description: "Instead of just giving answers, Lumina asks the right questions to help you arrive at solutions on your own.",
    icon: 'fa-lightbulb',
  },
  {
    id: '3',
    title: 'Any Subject, Any Level',
    description: 'From primary school arithmetic to advanced postgraduate research, Lumina is trained on the vast sum of human knowledge.',
    icon: 'fa-graduation-cap',
  },
  {
    id: '4',
    title: 'Interactive Visualizations',
    description: 'Bored of text? Lumina generates diagrams, charts, and code snippets to explain complex visual concepts.',
    icon: 'fa-chart-network',
  },
  {
    id: '5',
    title: 'Multilingual Support',
    description: 'Learn in over 50 languages. Lumina can translate concepts or help you master a new language natively.',
    icon: 'fa-language',
  },
  {
    id: '6',
    title: 'Progress Analytics',
    description: 'Track your growth with deep insights into your learning velocity, mastery levels, and retention rates.',
    icon: 'fa-chart-line',
  },
];

const Features: React.FC = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-16">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-3">Why Lumina?</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Designed for the way you learn</h3>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Traditional education is one-size-fits-all. Lumina is built on the science of mastery learning, ensuring you never move forward until you truly understand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="p-8 rounded-3xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50 transition-all duration-300 text-left group"
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-2xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <i className={`fas ${feature.icon}`}></i>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
