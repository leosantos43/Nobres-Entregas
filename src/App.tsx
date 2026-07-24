import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { MissionVisionValues } from './components/MissionVisionValues';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { Process } from './components/Process';
import { Marketplaces } from './components/Marketplaces';
import { Coverage } from './components/Coverage';
import { QuoteSimulator } from './components/QuoteSimulator';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1F2937] font-sans antialiased overflow-x-hidden selection:bg-[#0A8FF2] selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <MissionVisionValues />
        <Services />
        <Features />
        <Process />
        <Marketplaces />
        <Coverage />
        <QuoteSimulator />
        <FAQ />
        <ContactForm />
        <CTA />
      </main>

      {/* Footer & Floating WhatsApp */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
