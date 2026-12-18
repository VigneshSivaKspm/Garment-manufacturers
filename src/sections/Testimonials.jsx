import React from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { BRAND } from '../config/brand';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Sample B2B Perspectives"
            title="Built Around Better Business Relationships."
          />

          <div className="inline-flex items-center px-3.5 py-2 rounded-[4px] bg-[#F0ECE5] border border-[#DCD8CF]">
            <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#69736C]">
              {BRAND.notices.testimonialsDisclaimer}
            </span>
          </div>
        </div>

        {/* Sophisticated Editorial Quotation Layout (No Star Ratings or Fake Photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 border-t border-[#DCD8CF] pt-10">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r last:border-0 border-dashed border-[#DCD8CF] pb-8 lg:pb-0 lg:pr-8 last:pr-0"
            >
              <div>
                <Quote
                  className="w-6 h-6 text-[#BD6749] mb-5 stroke-[1.5]"
                  aria-hidden="true"
                />
                <p className="font-display text-xl sm:text-[22px] leading-snug text-[#202421]">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 pt-4 border-t border-dashed border-[#DCD8CF]">
                <p className="font-medium text-sm text-[#193B32]">{item.role}</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69736C] mt-1">
                  {item.context} • Demo Quote
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
