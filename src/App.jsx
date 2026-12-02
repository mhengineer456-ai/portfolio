import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import KyaraShowcase from './components/KyaraShowcase';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import TechStackSection from './components/TechStackSection';
import ProcessSection from './components/ProcessSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle);
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar with live IST clock and resume CTA */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <KyaraShowcase />
        <ProjectsSection />
        <TechStackSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProcessSection />
        <ContactSection prefilledService={selectedService} />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
