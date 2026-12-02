import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Code2,
  Server,
  Database,
  Cloud,
  CheckCircle2,
  Terminal,
  Cpu,
  Sparkles,
} from 'lucide-react';

export default function TechStackSection() {
  const { techStack } = portfolioData;
  const [activeTab, setActiveTab] = useState('frontend');

  const tabs = [
    { id: 'frontend', label: 'Frontend & 3D WebGL', icon: Code2, count: techStack?.frontend?.length || 0 },
    { id: 'backend', label: 'Backend & APIs', icon: Server, count: techStack?.backend?.length || 0 },
    { id: 'databases', label: 'Databases & Storage', icon: Database, count: techStack?.databases?.length || 0 },
    { id: 'aiAndTools', label: 'AI, Hardware & Tools', icon: Sparkles, count: (techStack?.aiAndTools || techStack?.cloudDevops)?.length || 0 },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>MODERN TECH STACK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Production-Tested Technologies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A battle-tested stack chosen for performance, type-safety, maintainability, and rapid developer velocity across enterprise and startup environments.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-black/40">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {(techStack?.[activeTab] || [])?.map((skill, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-card border border-slate-800/80 hover:border-indigo-500/30 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">
                    Experience: {skill.experience}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
