
import React from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Medical Student',
    content: "Lumina saved my anatomy grade. It breaks down complex medical concepts better than my actual textbooks. The analogies are genuinely brilliant.",
    avatar: 'https://picsum.photos/seed/sarah/100/100',
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'HS Senior',
    content: "I used to hate math, but having a tutor that doesn't get frustrated when I ask the same question five times changed everything. Highly recommended!",
    avatar: 'https://picsum.photos/seed/david/100/100',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Parent of 2',
    content: "As a working parent, I can't always sit and help with homework. Lumina gives my kids the support they need while giving me peace of mind.",
    avatar: 'https://picsum.photos/seed/elena/100/100',
  },
];

const Testimonials: React.FC = () => {
  return (
    <div className="py-24 overflow-hidden bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-3">Community Love</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Changing lives, one lesson at a time</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl relative">
              <i className="fas fa-quote-left text-indigo-500 text-4xl opacity-20 absolute top-6 left-6"></i>
              <p className="text-slate-300 text-lg mb-8 relative z-10 italic">"{t.content}"</p>
              <div className="flex items-center space-x-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-indigo-500/30" />
                <div>
                  <h5 className="font-bold text-white">{t.name}</h5>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
