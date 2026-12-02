import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Quote,
  Star,
  MessageSquare,
  CheckCircle,
  ShieldCheck,
  Code2,
  Zap,
  Users,
  Award,
} from 'lucide-react';

export default function TestimonialsSection() {
  const { peerEndorsements } = portfolioData;

  const coreStrengths = [
    {
      title: "Strong Computer Science Fundamentals",
      desc: "Deep grasp of Data Structures, Algorithms, Object-Oriented Design, and relational database normalization.",
      icon: Code2,
    },
    {
      title: "Fast Learner & High Adaptability",
      desc: "Able to pick up unfamiliar tech stacks, libraries, and internal team frameworks in days, not months.",
      icon: Zap,
    },
    {
      title: "Disciplined Git & Async Communication",
      desc: "Comfortable with pull requests, constructive code reviews, concise Slack updates, and documented code.",
      icon: Users,
    },
    {
      title: "Production Mindset From Day One",
      desc: "Focus on error handling, responsive mobile-first UI, SEO, web vitals, and clean architecture.",
      icon: Award,
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>ENGINEERING REPUTATION & STRENGTHS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Why Hiring Managers & Founders Trust My Work
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            As a dedicated developer entering the professional ecosystem, here is what mentors, technical collaborators, and code reviewers say about my work ethic and velocity.
          </p>
        </div>

        {/* 4 Core Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {coreStrengths.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-indigo-500/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white mb-2">{s.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Peer & Mentor Endorsements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {(peerEndorsements || []).map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl glass-card border border-slate-800 hover:border-indigo-500/30 transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-6 right-6 text-slate-800 group-hover:text-indigo-500/20 transition-colors">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-mono font-bold text-slate-300 ml-2">Peer Endorsement</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10 italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-indigo-400 font-medium">{item.title}</p>
                  <p className="text-[11px] text-slate-500">{item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
