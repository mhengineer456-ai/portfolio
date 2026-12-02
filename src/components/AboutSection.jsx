import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  Download,
  User,
  Briefcase,
  Sparkles,
  Layers,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function AboutSection() {
  const { personal, about, jobSpecification } = portfolioData;

  return (
    <section id="about" className="py-24 relative bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <User className="w-3.5 h-3.5" />
            <span>BACKGROUND & SPECIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            About Me & Technical Journey
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A developer who loves crafting performant software, solving real-world challenges, and contributing to collaborative engineering cultures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          {/* Left Column: Profile Card & Quick Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-card border border-slate-800 text-center relative overflow-hidden">
              <div className="relative w-40 h-44 sm:w-44 sm:h-48 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl group">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full object-cover object-[center_15%] group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
                  <span className="text-[10px] font-mono text-white">Paras Goyal</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">{personal.name}</h3>
              <p className="text-sm text-indigo-400 font-mono mb-4">{personal.role}</p>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-2 text-xs mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-400">Notice Period:</span>
                  <span className="font-semibold text-emerald-400">Immediate (0 Days)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-semibold text-slate-200">{personal.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Roles:</span>
                  <span className="font-semibold text-indigo-300 text-right">Full-Stack / React / Node</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">English Fluency:</span>
                  <span className="font-semibold text-slate-200">Fluent / Professional</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                {personal.github && (
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                    title="GitHub Profile"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
                {personal.linkedin && (
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                )}
                <a
                  href={personal.resumeUrl}
                  download="Paras_Goyal_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-md shadow-indigo-600/20 hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Recruiter & Client Quick Highlights */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>What I Bring to Your Team</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {jobSpecification.keyHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Detailed Narrative & Education */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio Narrative */}
            <div className="p-8 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h3 className="text-2xl font-bold text-white mb-2">{about.headline}</h3>
              {about.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-300 text-sm leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Education & Qualifications */}
            <div className="p-8 rounded-3xl glass-card border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-400 mb-6">
                <GraduationCap className="w-4 h-4" />
                <span>EDUCATION & FORMAL TRAINING</span>
              </div>

              <div className="space-y-6">
                {about.education.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-indigo-500/40 pl-5 relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 absolute -left-[6px] top-1.5 shadow-sm"></span>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                      <span className="text-xs font-mono text-emerald-400 font-semibold px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 w-fit">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-300 font-medium mb-1.5">{edu.institution}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Passions & Cultural Interests */}
            {about.passions && (
              <div className="p-6 rounded-3xl glass-card border border-slate-800">
                <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-4">
                  Passions & Global Outlook
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {about.passions.map((p, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                      <h5 className="text-xs font-bold text-white mb-1">{p.title}</h5>
                      <p className="text-[11px] text-slate-400 leading-tight">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
