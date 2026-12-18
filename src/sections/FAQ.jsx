import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div data-aos="fade-right" className="lg:col-span-4 lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clarity on Every Production Stage."
              description="Common questions covering garment categories, private-label support, sampling, fabrics, sizing and the demonstration enquiry workflow."
            />
          </div>

          <div data-aos="fade-left" className="lg:col-span-8">
            <FAQAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
