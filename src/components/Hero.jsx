import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  ArrowRight,
  Calendar,
  Download,
  Briefcase,
  Clock,
  Sparkles,
  Code2,
  FileText,
} from 'lucide-react';

export default function Hero() {
  const { personal, jobSpecification } = portfolioData;
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Background glow & subtle tech grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-pink-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Profile Photo / Avatar with Interactive Status */}
          <div className="mb-8 relative inline-block">
            <div className="relative group mx-auto">
              {/* Animated Glowing Ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500"></div>
              
              {/* Profile Image Container */}
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-indigo-400/50 bg-slate-900 shadow-2xl mx-auto ring-4 ring-indigo-500/10">
                {!imageError ? (
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-[center_15%] transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-slate-900 text-white font-mono font-bold text-2xl">
                    <span>{personal.initials || 'PG'}</span>
                    <span className="text-[10px] text-indigo-300 font-sans font-normal mt-1">Dev Photo</span>
                  </div>
                )}
              </div>

              {/* Status Dot */}
              <div className="absolute bottom-1 right-2 sm:bottom-2 sm:right-3 bg-[#080c14] rounded-full p-1 border border-slate-800 shadow-md">
                <span className="flex h-3.5 w-3.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium glass-pill text-indigo-300 mb-6 border border-indigo-500/20 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-semibold text-white tracking-wide">Status:</span>
            <span>{personal.statusBadge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">{personal.name}</span>. <br />
            <span className="text-slate-100 text-3xl sm:text-5xl lg:text-6xl font-bold">
              Full-Stack Software Developer
            </span>
          </h1>

          {/* Job Specification Roles Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {jobSpecification.targetRoles.map((role, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-900/80 text-indigo-300 border border-indigo-500/20 shadow-sm"
              >
                {role}
              </span>
            ))}
          </div>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-10 max-w-3xl mx-auto">
            {personal.bio} Ready to build high-performance products for international and Indian companies as a <strong className="text-white">Full-Time Engineer</strong> or <strong className="text-white">Project Contractor</strong>.
          </p>

          {/* Action CTAs: Resume, Projects, Interview */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-700 text-white shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Interview / Call</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </a>

            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold glass-card text-slate-200 hover:text-white hover:bg-slate-800/80 transition-all hover:-translate-y-0.5 border border-slate-700"
            >
              <Code2 className="w-4 h-4 text-indigo-400" />
              <span>Explore Live Projects</span>
            </a>

            <a
              href={personal.resumeUrl}
              download="Paras_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 transition-all hover:-translate-y-0.5 shadow-lg shadow-emerald-500/10"
            >
              <Download className="w-4 h-4" />
              <span>Download CV / Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
