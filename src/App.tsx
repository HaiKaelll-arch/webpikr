import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProgramSection } from './components/ProgramSection';
import { JourneyTimeline } from './components/JourneyTimeline';
import { GallerySection } from './components/GallerySection';
import { Statistics } from './components/Statistics';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export const App: React.FC = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white flex flex-col font-sans">
      {/* Sticky Navbar */}
      <Navbar onOpenContact={() => setContactModalOpen(true)} />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section (4 Nilai Utama PIK-R) */}
        <About />

        {/* Main Work Programs & Documentation (2024/2025 & 2025/2026) */}
        <ProgramSection />

        {/* Journey Timeline (2024/2025 -> 2025/2026) */}
        <JourneyTimeline />

        {/* Activity Photo Gallery & Lightbox */}
        <GallerySection />

        {/* Impact Statistics */}
        <Statistics />

        {/* CTA Section */}
        <CTASection onOpenContact={() => setContactModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setContactModalOpen(true)} />

      {/* Interactive Contact / Inquiry Dialog */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
};

export default App;
