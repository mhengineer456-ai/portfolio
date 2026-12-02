import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Mail,
  MessageCircle,
  Calendar,
  Send,
  Copy,
  Check,
  Clock,
  Sparkles,
  ArrowRight,
  Download,
  Building2,
  Briefcase,
  MapPin,
  FileText,
  ExternalLink,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export default function ContactSection({ prefilledService }) {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    opportunityType: 'Full-Time Software Engineer',
    workMode: 'Remote (India)',
    hiringStage: 'Initial Recruiter Screening Call',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const constructMailtoUrl = () => {
    const subject = encodeURIComponent(
      `[Job Opportunity] ${formData.opportunityType} at ${formData.company || 'Company'} - ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Paras,\n\n` +
      `I am reaching out regarding a full-time software engineering role:\n\n` +
      `• Recruiter / Hiring Manager: ${formData.name}\n` +
      `• Company / Organization: ${formData.company || 'Not Specified'}\n` +
      `• Work Email: ${formData.email}\n` +
      `• Role / Position: ${formData.opportunityType}\n` +
      `• Work Mode & Location: ${formData.workMode}\n` +
      `• Proposed Next Step: ${formData.hiringStage}\n\n` +
      `Job Description / Role Details:\n` +
      `${formData.message}\n\n` +
      `Looking forward to speaking with you.\n` +
      `Best regards,\n` +
      `${formData.name}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const constructWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hi Paras, I'm ${formData.name || 'a recruiter'} from ${formData.company || 'our company'}. ` +
      `I reviewed your portfolio and would like to discuss a ${formData.opportunityType || 'Full-Time Software Engineer'} opening (${formData.workMode}).`
    );
    return `https://wa.me/${personal.whatsapp}?text=${text}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const formattedMessage = `[Next Step: ${formData.hiringStage}]\n\n${formData.message}`;

    if (personal.googleScriptUrl) {
      setIsSubmitting(true);
      try {
        await fetch(personal.googleScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            company: formData.company,
            opportunityType: formData.opportunityType,
            workMode: formData.workMode,
            message: formattedMessage,
          }),
        });
        setSubmitted(true);
      } catch (err) {
        setSubmitError(
          'Could not reach the submission service. Please try again or email directly.'
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Fallback to mailto if Google Apps Script URL is not yet configured
    const mailtoUrl = constructMailtoUrl();
    window.open(mailtoUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OPEN TO FULL-TIME ROLES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Hire Paras for Your Engineering Team
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Actively seeking <strong className="text-white">Full-Time Software Engineer Roles</strong> (Remote, Hybrid, or On-Site). Immediate joiner with 0 days notice period.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-start">
          {/* Left Column: Direct Recruiter Touchpoints & Fast Track */}
          <div className="lg:col-span-5 space-y-4">
            {/* Interview Booking Card */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-indigo-500/40 transition-all shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Schedule an Interview / Technical Call</h4>
                  <p className="text-xs text-slate-400">15–30 minute introductory or technical screen</p>
                </div>
              </div>
              <a
                href={`mailto:${personal.email}?subject=Interview%20Request%20for%20Paras%20Goyal%20(Software%20Engineer)&body=Hi%20Paras,%0A%0AWe%20reviewed%20your%20portfolio%20and%20would%20like%20to%20invite%20you%20for%20an%20interview.%0A%0ACompany:%20%0ARole:%20%0AProposed%20Time%20/%20Date:%20%0AMeeting%20Link:%20`}
                className="w-full mt-2 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Interview Time Slot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* WhatsApp Fast Track */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-emerald-500/40 transition-all shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Direct WhatsApp (Fastest Response)</h4>
                  <p className="text-xs text-slate-400">Direct line for recruiters, hiring managers & founders</p>
                </div>
              </div>
              <a
                href={`https://wa.me/${personal.whatsapp}?text=Hi%20Paras,%20I%20reviewed%20your%20software%20engineering%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity.`}
                target="_blank"
                rel="noreferrer"
                className="w-full mt-2 py-3 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({personal.phoneDisplay})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Direct Email Card with 1-Click Launch & Copy */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 hover:border-purple-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Direct Email</h4>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-mono transition-colors"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex items-center justify-between pt-1">
                <a
                  href={`mailto:${personal.email}`}
                  className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Open in default email app</span>
                </a>
                {copiedEmail && (
                  <span className="text-[11px] font-mono text-emerald-400">
                    ✓ Copied to clipboard!
                  </span>
                )}
              </div>
            </div>

            {/* Recruiter Cheat Sheet: Snapshot */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>RECRUITER SNAPSHOT</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Immediate Joiner
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">NOTICE PERIOD</span>
                  <span className="text-emerald-400 font-semibold">0 Days (Ready)</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">TIMEZONE OVERLAP</span>
                  <span className="text-white font-medium">US (EST/PST) & EU</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">EXPERIENCE</span>
                  <span className="text-white font-medium">1.5 Years Full-Stack</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-mono">LOCATION</span>
                  <span className="text-white font-medium">Remote / Relocation</span>
                </div>
              </div>

              {/* Instant Resume Download within the card */}
              <div className="pt-2">
                <a
                  href={personal.resumeUrl}
                  download="Paras_Goyal_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Paras's Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting Recruiter Connection Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-card border border-slate-800 shadow-2xl relative">
              {submitted ? (
                <div className="py-12 text-center space-y-5 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Your inquiry has been recorded and sent directly to <strong className="text-indigo-400">{personal.email}</strong>.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                    <a
                      href={constructWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/20"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Also Send via WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-white">Share a Job Opportunity</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Send role details or an interview invite directly to Paras
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                      ⚡ Immediate Joiner
                    </span>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <span>Your Name / Recruiter Name *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Miller"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <span>Work Email *</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Company / Organization *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Corp / Tech Startup"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Role / Position *</span>
                      </label>
                      <select
                        value={formData.opportunityType}
                        onChange={(e) => setFormData({ ...formData, opportunityType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      >
                        <option value="Full-Time Software Engineer">Full-Time Software Engineer</option>
                        <option value="Full-Stack Developer (React & Node.js)">Full-Stack Developer (React & Node.js)</option>
                        <option value="Frontend / Three.js 3D Developer">Frontend / Three.js 3D Developer</option>
                        <option value="Backend / ERP & SQL Developer">Backend / ERP & SQL Developer</option>
                        <option value="Junior SWE / Associate Developer">Junior SWE / Associate Developer</option>
                      </select>
                    </div>
                  </div>

                  {/* Work Arrangement & Hiring Stage */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Work Mode & Location</span>
                      </label>
                      <select
                        value={formData.workMode}
                        onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      >
                        <option value="Remote (India)">Remote (India)</option>
                        <option value="Hybrid / On-Site (India - Open to Relocation)">Hybrid / On-Site (India - Relocation Open)</option>
                        <option value="Remote (International / US / EU Overlap)">Remote (International / US / EU Overlap)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Proposed Next Step</span>
                      </label>
                      <select
                        value={formData.hiringStage}
                        onChange={(e) => setFormData({ ...formData, hiringStage: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      >
                        <option value="Initial Recruiter Screening Call">Initial Recruiter Screening Call</option>
                        <option value="Technical Interview / Live Discussion">Technical Interview / Live Discussion</option>
                        <option value="Hiring Manager Intro">Hiring Manager Intro</option>
                        <option value="Share JD & Compensation Details">Share JD & Compensation Details</option>
                      </select>
                    </div>
                  </div>

                  {/* Message / Job Details */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Job Description / Role Requirements *</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Paste the job description, required tech stack, CTC/compensation range, or LinkedIn job link..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-700 disabled:opacity-60 disabled:cursor-not-allowed text-white shadow-xl shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 group hover:-translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        <span>Submit Job Opportunity</span>
                      </>
                    )}
                  </button>

                  {/* Direct Contact Alternatives */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono gap-2">
                    <span className="flex items-center gap-1 text-slate-400">
                      ⚡ Direct delivery to <strong className="text-slate-200">{personal.email}</strong>
                    </span>
                    <a
                      href={`https://wa.me/${personal.whatsapp}?text=Hi%20Paras,%20I%20would%20like%20to%20discuss%20a%20developer%20role.`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 hover:text-emerald-300 underline font-sans font-medium"
                    >
                      Or ping directly on WhatsApp →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
