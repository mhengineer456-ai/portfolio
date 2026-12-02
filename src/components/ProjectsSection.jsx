import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  ExternalLink,
  Layers,
  TrendingUp,
  CheckCircle,
  X,
  Code2,
  Server,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PROVEN TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Selected Engineering Case Studies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Real-world systems built for venture-funded startups, scale-ups, and global businesses. Each project demonstrates measurable performance, high security, and clear ROI.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 border border-slate-800/80"
            >
              <div>
                {/* Image & Overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-black/30" />
                  
                  {/* Category & Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-black/70 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-500/30">
                      {project.clientType}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                    {project.summary}
                  </p>

                  {/* Highlight Metric / Impact Pill */}
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-indigo-500/20 mb-4 flex items-start gap-2.5">
                    <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-200 font-medium leading-snug">
                      <strong className="text-emerald-400">Impact: </strong>
                      {project.impact}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/40 text-slate-400">
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between">
                <button
                  onClick={() => {
                    setActiveModalProject(project);
                    setActiveGalleryIdx(0);
                  }}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 group/btn"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all"
                      title="View Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Deep Dive Case Study */}
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl bg-[#0c1220] border border-slate-700 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {activeModalProject.category}
                </span>
                <span className="ml-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {activeModalProject.clientType}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{activeModalProject.title}</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                {activeModalProject.summary}
              </p>

              {/* Problem / Solution Grid */}
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-400 mb-1 flex items-center gap-1.5">
                    <span>The Challenge & Bottleneck</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeModalProject.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/20">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1 flex items-center gap-1.5">
                    <span>The Engineering Solution</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeModalProject.solution}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Business & Performance Impact</span>
                  </h4>
                  <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                    {activeModalProject.impact}
                  </p>
                </div>
              </div>

              {/* Full Tech Stack */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Technologies Used in this Architecture
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Multi-Screen Gallery (e.g. Warehouse ERP 5 Modules) */}
              {activeModalProject.gallery && (
                <div className="mb-6 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Live Production Modules ({activeModalProject.gallery.length} Screens)</span>
                    </h4>
                    <span className="text-[11px] font-mono text-indigo-400">
                      Module {activeGalleryIdx + 1} of {activeModalProject.gallery.length}
                    </span>
                  </div>

                  {/* Module Selector Chips */}
                  <div className="flex items-center gap-1.5 flex-wrap mb-4">
                    {activeModalProject.gallery.map((item, gIdx) => (
                      <button
                        key={gIdx}
                        onClick={() => setActiveGalleryIdx(gIdx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          activeGalleryIdx === gIdx
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {item.title.split(' ')[0]} {item.title.split(' ')[1] || ''}
                      </button>
                    ))}
                  </div>

                  {/* Active Module Full Preview */}
                  <div className="rounded-xl overflow-hidden border border-slate-700 bg-black relative mb-3">
                    <img
                      src={activeModalProject.gallery[activeGalleryIdx].url}
                      alt={activeModalProject.gallery[activeGalleryIdx].title}
                      className="w-full h-auto max-h-[380px] object-cover object-top"
                    />
                    <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h5 className="text-xs font-bold text-white">
                          {activeModalProject.gallery[activeGalleryIdx].title}
                        </h5>
                        <p className="text-[11px] text-slate-400">
                          {activeModalProject.gallery[activeGalleryIdx].desc}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 shrink-0 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 w-fit">
                        {activeModalProject.gallery[activeGalleryIdx].subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Thumbnail Row */}
                  <div className="grid grid-cols-5 gap-2">
                    {activeModalProject.gallery.map((thumb, tIdx) => (
                      <button
                        key={tIdx}
                        onClick={() => setActiveGalleryIdx(tIdx)}
                        className={`rounded-lg overflow-hidden border transition-all ${
                          activeGalleryIdx === tIdx
                            ? 'border-indigo-500 ring-2 ring-indigo-500/40'
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumb.url}
                          alt={thumb.title}
                          className="w-full h-12 object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Screenshots Gallery if available (without gallery) */}
              {!activeModalProject.gallery && activeModalProject.screenshots && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Production Screenshots (Web & Mobile Experience)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeModalProject.screenshots.web && (
                      <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 group">
                        <img
                          src={activeModalProject.screenshots.web}
                          alt="Web View"
                          className="w-full h-32 object-cover object-top group-hover:scale-105 transition duration-300"
                        />
                        <div className="p-2 text-center text-[10px] font-mono text-slate-300 bg-slate-950">
                          🖥️ Web Dashboard
                        </div>
                      </div>
                    )}
                    {activeModalProject.screenshots.mobileChat && (
                      <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 group">
                        <img
                          src={activeModalProject.screenshots.mobileChat}
                          alt="Mobile Chat"
                          className="w-full h-32 object-cover object-top group-hover:scale-105 transition duration-300"
                        />
                        <div className="p-2 text-center text-[10px] font-mono text-slate-300 bg-slate-950">
                          📱 Mobile Chat App
                        </div>
                      </div>
                    )}
                    {activeModalProject.screenshots.mobileAvatar && (
                      <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900 group">
                        <img
                          src={activeModalProject.screenshots.mobileAvatar}
                          alt="3D Avatar Stage"
                          className="w-full h-32 object-cover object-top group-hover:scale-105 transition duration-300"
                        />
                        <div className="p-2 text-center text-[10px] font-mono text-slate-300 bg-slate-950">
                          ✨ 3D Avatar Stage
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Modal CTA Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-600 hover:to-purple-700"
                >
                  Discuss a Similar Project
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
