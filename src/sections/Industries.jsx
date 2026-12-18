import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { INDUSTRIES_SERVED } from '../data/manufacturing';

export default function Industries() {
  return (
    <section
      id="industries"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Businesses We Serve"
            title="Manufacturing Solutions for Every Stage of Your Brand."
            description="Structured garment development and apparel production approaches tailored to emerging labels, multi-store retailers, institutional buyers and international sourcing teams."
          />
        </div>

        {/* Staggered Magazine-Style Layout (6 Customer Segments) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
          {INDUSTRIES_SERVED.map((segment, idx) => {
            const staggered = idx % 3 === 1;
            return (
              <article
                key={segment.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 100, 200)}
                className={`border-t border-[#DCD8CF] pt-6 ${
                  staggered ? 'lg:mt-10' : ''
                }`}
              >
                <div className="editorial-img-wrap aspect-[4/3] w-full border border-[#DCD8CF]">
                  <img
                    src={segment.image}
                    alt={segment.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#BD6749]">
                    Segment 0{idx + 1}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#202421]">
                    {segment.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#69736C] leading-relaxed">
                    {segment.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
