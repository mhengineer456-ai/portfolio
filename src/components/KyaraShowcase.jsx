import React, { useState } from 'react';
import {
  Monitor,
  Smartphone,
  Sparkles,
  Cpu,
  Layers,
  Zap,
  CheckCircle2,
  ExternalLink,
  Mic,
  Maximize2,
  FileText,
  Volume2,
} from 'lucide-react';

export default function KyaraShowcase() {
  const [activeDevice, setActiveDevice] = useState('web');

  const screenshots = {
    web: '/projects/kyara-web.jpg',
    mobileChat: '/projects/kyara-mobile-chat.jpg',
    mobileAvatar: '/projects/kyara-mobile-avatar.jpg',
  };

  const featurePillars = [
    {
      title: "Three.js & WebGL 3D Avatar",
      desc: "Interactive virtual human with speech-synchronized facial expressions, skeletal mesh animation, and real-time morph targets.",
      icon: Sparkles,
      color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    },
    {
      title: "80%+ LLM Token Savings",
      desc: "Engineered hybrid rule-based intent classification and semantic parsing to reduce costly LLM API token consumption by over 80%.",
      icon: Zap,
      color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
    },
    {
      title: "Full-Duplex Voice & Multimodal",
      desc: "Bilingual voice interaction (STT/TTS) in Hindi and English alongside Computer Vision OCR for physical manufacturing documents.",
      icon: Mic,
      color: "from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30",
    },
    {
      title: "Cross-Platform: Web & Mobile",
      desc: "Engineered responsive architecture running seamlessly on large desktop command screens and mobile devices for floor managers.",
      icon: Smartphone,
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    },
  ];

  return (
    <section id="kyara-showcase" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950/80 via-[#0a0f1d] to-slate-950/90 border-y border-slate-800/80">
      {/* Background radial spotlights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-gradient-to-tr from-purple-600/15 via-indigo-600/15 to-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 mb-4 shadow-lg shadow-purple-500/10">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="font-bold tracking-wide">FLAGSHIP SYSTEM SPOTLIGHT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Kyara AI – Manufacturing Co-Pilot & 3D Digital Human
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A state-of-the-art enterprise AI operations platform built by Paras Goyal. Delivering real-time manufacturing intelligence, full-duplex voice interaction, and 3D WebGL avatar rendering across both <strong className="text-white">Web Desktop</strong> and <strong className="text-white">Mobile</strong> environments.
          </p>
        </div>

        {/* Interactive Device View Mode Switcher */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          <button
            onClick={() => setActiveDevice('web')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeDevice === 'web'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-102'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>Enterprise Web Dashboard</span>
          </button>

          <button
            onClick={() => setActiveDevice('mobile-chat')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeDevice === 'mobile-chat'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-102'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile App (AI Chat)</span>
          </button>

          <button
            onClick={() => setActiveDevice('mobile-avatar')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeDevice === 'mobile-avatar'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-102'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Mobile 3D Avatar Stage</span>
          </button>

          <button
            onClick={() => setActiveDevice('dual')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeDevice === 'dual'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30 scale-102'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Side-by-Side (Web & Mobile)</span>
          </button>
        </div>

        {/* Display Frame Area */}
        <div className="max-w-6xl mx-auto mb-16">
          {/* 1. Web View */}
          {activeDevice === 'web' && (
            <div className="rounded-2xl sm:rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-2xl overflow-hidden transition-all duration-300">
              {/* Browser Header Bar */}
              <div className="px-4 py-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <div className="flex items-center gap-2 px-4 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400 w-full max-w-md justify-center">
                  <span className="text-emerald-400">https://</span>
                  <span>kyara.goyalcreations.com/dashboard</span>
                </div>
                <div className="text-[11px] font-mono text-indigo-400 hidden sm:block">
                  Verified: Paras Goyal (MD Co-Pilot)
                </div>
              </div>
              
              {/* Image Preview */}
              <div className="relative group">
                <img
                  src={screenshots.web}
                  alt="Kyara AI Enterprise Web Dashboard"
                  className="w-full h-auto object-cover object-top max-h-[620px] transition duration-500"
                />
                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs font-mono text-slate-200 flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Desktop View (1920x1080)</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. Mobile Chat View */}
          {activeDevice === 'mobile-chat' && (
            <div className="flex justify-center transition-all duration-300">
              <div className="w-full max-w-[380px] rounded-[44px] p-3.5 bg-gradient-to-b from-slate-700 to-slate-900 shadow-2xl border-4 border-slate-800">
                <div className="rounded-[36px] overflow-hidden bg-black relative border border-slate-800">
                  <img
                    src={screenshots.mobileChat}
                    alt="Kyara AI Mobile Chat Interface"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-20"></div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Mobile Avatar Stage View */}
          {activeDevice === 'mobile-avatar' && (
            <div className="flex justify-center transition-all duration-300">
              <div className="w-full max-w-[380px] rounded-[44px] p-3.5 bg-gradient-to-b from-purple-800/40 via-slate-800 to-slate-900 shadow-2xl border-4 border-purple-500/30">
                <div className="rounded-[36px] overflow-hidden bg-black relative border border-slate-800">
                  <img
                    src={screenshots.mobileAvatar}
                    alt="Kyara AI 3D Virtual Human Avatar Mobile Stage"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-20"></div>
                </div>
              </div>
            </div>
          )}

          {/* 4. Dual View (Web + Mobile Side-by-Side) */}
          {activeDevice === 'dual' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-300">
              {/* Web on Left */}
              <div className="lg:col-span-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
                <div className="px-4 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="font-mono text-[11px]">Desktop Command Center</span>
                </div>
                <img
                  src={screenshots.web}
                  alt="Desktop Web Dashboard"
                  className="w-full h-auto object-cover max-h-[480px]"
                />
              </div>

              {/* Mobile on Right */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[280px] rounded-[38px] p-2.5 bg-slate-800 shadow-2xl border-2 border-slate-700">
                  <div className="rounded-[30px] overflow-hidden bg-black">
                    <img
                      src={screenshots.mobileAvatar}
                      alt="Mobile 3D Virtual Human"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4 Architecture & Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {featurePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-card border border-slate-800/80 hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${pillar.color} border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
