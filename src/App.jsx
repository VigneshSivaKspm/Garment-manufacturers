import React, { useEffect } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Collections from './sections/Collections';
import About from './sections/About';
import ProductionStats from './sections/ProductionStats';
import ManufacturingServices from './sections/ManufacturingServices';
import GarmentShowcase from './sections/GarmentShowcase';
import ProductDevelopment from './sections/ProductDevelopment';
import Infrastructure from './sections/Infrastructure';
import PrivateLabel from './sections/PrivateLabel';
import Customisation from './sections/Customisation';
import QualityAssurance from './sections/QualityAssurance';
import Sustainability from './sections/Sustainability';
import Industries from './sections/Industries';
import WhyChooseUs from './sections/WhyChooseUs';
import Lookbook from './sections/Lookbook';
import Team from './sections/Team';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    try {
      AOS.init({
        duration: prefersReducedMotion ? 0 : 750,
        offset: 90,
        easing: 'ease-out-cubic',
        once: true,
        disable: prefersReducedMotion,
      });
    } catch {
      document.documentElement.classList.add('aos-fallback');
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#202421]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#193B32] focus:text-[#FAF9F6] focus:rounded-[4px] focus:text-sm"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <Collections />
        <About />
        <ProductionStats />
        <ManufacturingServices />
        <GarmentShowcase />
        <ProductDevelopment />
        <Infrastructure />
        <PrivateLabel />
        <Customisation />
        <QualityAssurance />
        <Sustainability />
        <Industries />
        <WhyChooseUs />
        <Lookbook />
        <Team />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
