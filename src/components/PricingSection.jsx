import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Check,
  Zap,
  ArrowRight,
  Briefcase,
  CreditCard,
  Building,
  Sparkles,
} from 'lucide-react';

export default function PricingSection({ currency, setCurrency, onSelectTier }) {
  const { hiringOptions } = portfolioData;

  const formatPrice = (option) => {
    if (option.id === 'fulltime') {
      return currency === 'INR' ? option.inrSalary : option.usdSalary;
    }
    if (currency === 'INR') {
      return `₹${option.inrPrice.toLocaleString('en-IN')}`;
    }
    return `$${option.usdPrice.toLocaleString('en-US')}`;
  };

  return (
    <section id="pricing" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>HOW TO HIRE ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Full-Time Roles & Project Engagements
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Whether you are a recruiter looking for an immediate full-time software developer or a startup founder looking for an MVP builder, here are my available engagement models.
          </p>

          {/* Currency Switcher */}
          <div className="inline-flex items-center bg-slate-900 border border-slate-700 rounded-2xl p-1.5 shadow-xl">
            <button
              onClick={() => setCurrency('USD')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                currency === 'USD'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>🇺🇸 US Dollar ($ USD)</span>
            </button>
            <button
              onClick={() => setCurrency('INR')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                currency === 'INR'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>🇮🇳 Indian Rupee (₹ INR)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {hiringOptions.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-indigo-950/60 to-slate-900/90 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/15 lg:-translate-y-2'
                  : 'glass-card border border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{plan.tier}</h3>
                  {!plan.popular && (
                    <span className="text-[11px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs text-indigo-400 font-mono mb-2">{plan.subtitle}</p>

                <p className="text-xs text-slate-400 mb-6 leading-relaxed min-h-[36px]">
                  {plan.desc}
                </p>

                {/* Price / Compensation Display */}
                <div className="mb-6 p-4 rounded-2xl bg-black/40 border border-slate-800/80">
                  <div className="flex items-baseline gap-1">
                    <span className={`font-extrabold text-white tracking-tight ${plan.id === 'fulltime' ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>
                      {formatPrice(plan)}
                    </span>
                    {plan.period && (
                      <span className="text-xs font-mono text-slate-400">{plan.period}</span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400 mt-1">
                    {plan.billingNote}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                    Highlights & Capabilities:
                  </h4>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tier CTA */}
              <div>
                <a
                  href="#contact"
                  onClick={() => onSelectTier && onSelectTier(plan.tier)}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Global Notice */}
        <div className="mt-14 max-w-4xl mx-auto p-6 rounded-2xl glass-card border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <Building className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Full-Time Remote:</span> Open to contracts via Deel, Remote.com, or direct payroll in India / International.
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Freelance Milestones:</span> Escrow/Stripe/Wise for International clients & UPI/Razorpay for Indian clients.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
