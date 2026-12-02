import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Compass,
  Code,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle,
  FileCode,
} from 'lucide-react';

export default function ProcessSection() {
  const { process } = portfolioData;

  const iconMap = {
    Compass: Compass,
    Code: Code,
    ShieldCheck: ShieldCheck,
    Sparkles: Sparkles,
  };

  return (
    <section id="process" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>TRANSPARENT COLLABORATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How We Work Together
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A frictionless, milestone-driven workflow designed for founders across time zones. You always know exactly what is being built, when it will be delivered, and how it is tested.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(process || []).map((item, idx) => {
            const Icon = iconMap[item.icon] || Code;
            return (
              <div
                key={idx}
                className="relative p-7 rounded-3xl glass-card border border-slate-800/80 hover:border-indigo-500/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold text-slate-700 group-hover:text-indigo-400 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">Timeline</span>
                  <span className="text-xs font-mono font-semibold text-emerald-400 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                    {item.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
