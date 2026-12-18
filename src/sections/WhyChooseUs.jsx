import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { WHY_CHOOSE_ADVANTAGES } from '../data/manufacturing';

export default function WhyChooseUs() {
  return (
    <section
      id="why-leo"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Premium Typographic Composition */}
          <div data-aos="fade-right" className="lg:col-span-7 space-y-10">
            <SectionHeading
              eyebrow="Why Choose LEO Garments"
              title="More Than Manufacturing. A Better Production Experience."
            />

            {/* Alternating Two-Column Typographic Advantages (No Generic Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-[#DCD8CF] pt-8">
              {WHY_CHOOSE_ADVANTAGES.map((adv) => (
                <div
                  key={adv.number}
                  className="border-b border-dashed border-[#DCD8CF] pb-6"
                >
                  <span className="font-mono-tech text-xs tracking-[0.16em] text-[#BD6749]">
                    {adv.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium text-[#202421]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#69736C] leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Large Garment Craftsmanship Photograph */}
          <div data-aos="fade-left" className="lg:col-span-5">
            <div className="editorial-img-wrap aspect-[3/4] w-full border border-[#DCD8CF]">
              <img
                src="/images/why-craft.webp"
                alt="Detailed craftsmanship at an industrial garment sewing machine"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#69736C]">
              Consistent Construction • Structured Merchandising Communication
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
