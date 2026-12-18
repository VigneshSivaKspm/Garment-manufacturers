import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { BRAND } from '../config/brand';
import { INFRASTRUCTURE_DEPARTMENTS } from '../data/manufacturing';

export default function Infrastructure() {
  return (
    <section
      id="infrastructure"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div id="manufacturing" className="sr-only" aria-hidden="true" />
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Garment Manufacturing Infrastructure"
            title="Craftsmanship Supported by Technology."
            description="Dedicated departments structured for sample preparation, fabric cutting, sewing assembly, decoration, pressing and organised dispatch."
          />
          <p className="font-mono-tech text-[11px] text-[#69736C] max-w-sm border-l-2 border-[#BD6749] pl-3">
            {BRAND.notices.infrastructureDisclaimer}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {INFRASTRUCTURE_DEPARTMENTS.map((dept, idx) => (
            <article
              key={dept.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 90, 200)}
              className="bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] overflow-hidden flex flex-col"
            >
              <div className="editorial-img-wrap aspect-[16/10] w-full rounded-none border-b border-[#DCD8CF]">
                <img
                  src={dept.image}
                  alt={dept.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#BD6749]">
                    {dept.code}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#202421]">
                    {dept.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#69736C] leading-relaxed">
                    {dept.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-dashed border-[#DCD8CF] font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#69736C]">
                  Illustrative Facility Concept
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
