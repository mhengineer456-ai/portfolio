import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Mail,
  ArrowUp,
  Heart,
  Globe2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from './Icons';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-900 bg-[#060910] text-slate-400 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-mono font-bold text-white text-sm shadow-md">
                {personal.initials || 'PG'}
              </div>
              <span className="text-white font-bold text-base tracking-tight">
                {personal.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Full-Stack Software Engineer specializing in enterprise ERP applications, 3D Three.js WebGL systems, AI operations assistants, and high-performance APIs.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {personal.github && (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="X / Twitter"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About & Background
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">
                  Work Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services & Solutions
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  Tech Stack & Architecture
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  How We Collaborate
                </a>
              </li>
              <li>
                <a
                  href={personal.resumeUrl}
                  download="Paras_Goyal_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1.5 transition-colors"
                >
                  <span>Download CV / Resume (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Client Notice & Local Time */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 font-mono">
              Global Delivery
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono block">PRIMARY BASE</span>
                <span className="text-white font-medium flex items-center gap-1.5 mt-0.5">
                  <Globe2 className="w-3.5 h-3.5 text-indigo-400" />
                  India (IST, UTC +5:30)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Overlapping live working hours with US Eastern (EST), US Pacific (PST), and UK/Europe (GMT/CET).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            © {new Date().getFullYear()} {personal.name}. All rights reserved. Crafted for International & Indian Clients.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors font-mono text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
