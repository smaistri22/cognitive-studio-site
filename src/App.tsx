import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MethodCORE } from './components/MethodCORE';
import { ServicesSection } from './components/ServicesSection';
import { Comparisons } from './components/Comparisons';
import { FounderSection } from './components/FounderSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceTier } from './types';
import { COMPANY_INFO } from './data/content';

function AppContent() {
  const [selectedService, setSelectedService] = useState<ServiceTier | null>(null);

  const handleSelectService = (service: ServiceTier) => {
    setSelectedService(service);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Réservation : page de réservation en ligne si elle est configurée (COMPANY_INFO.bookingUrl),
  // sinon défilement vers le formulaire de contact.
  const handleOpenBooking = () => {
    if (COMPANY_INFO.bookingUrl) {
      window.open(COMPANY_INFO.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f6] text-[#2f2b2a] flex flex-col font-sans selection:bg-[#7a4e54] selection:text-white">
      
      {/* Main Header with Navigation, Direct Actions & Language Switcher */}
      <Header 
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero 
          onOpenBooking={handleOpenBooking}
        />

        {/* Method C.O.R.E. Interactive Explicator */}
        <MethodCORE />

        {/* Prestations & tarifs (100 % professionnels) */}
        <ServicesSection 
          onSelectService={handleSelectService}
          onOpenBooking={handleOpenBooking}
        />

        {/* Side-by-Side Objective Comparisons */}
        <Comparisons />

        {/* Academic Founder Profile (Simon Maistriau) */}
        <FounderSection />

        {/* Field Testimonials & Real Impact */}
        <TestimonialsSection />

        {/* Categorized FAQ */}
        <FAQSection />

        {/* Direct Contact & Booking System */}
        <ContactSection 
          selectedService={selectedService}
          onClearService={() => setSelectedService(null)}
        />
      </main>

      {/* Full Belgian Legal Footer, Collaborations & Address */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
