import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { SERVICE_GROUPS } from '../data/manufacturing';

export default function ManufacturingServices() {
  return (
    <section
      id="capabilities"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="mb-14 lg:mb-20">
          <SectionHeading
            eyebrow="Complete Garment Manufacturing Services"
            title="Everything Your Collection Needs."
            description="Ten core garment development and apparel production capabilities organised as an integrated sequence—from early design planning to retail-ready packaging."
          />
        </div>

        {/* Alternating Full-Width Feature Rows and Compact Typographic Service Lists */}
        <div className="space-y-16 lg:space-y-24">
          {SERVICE_GROUPS.map((group, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <div
                key={group.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-[#DCD8CF]"
              >
                {/* Photographic Feature Column */}
                <div
                  data-aos={imageFirst ? 'fade-right' : 'fade-left'}
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="editorial-img-wrap aspect-[16/11] w-full border border-[#DCD8CF]">
                    <img
                      src={group.image}
                      alt={group.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#69736C]">
                    {group.caption}
                  </p>
                </div>

                {/* Compact Typographic Service List Column */}
                <div
                  data-aos={imageFirst ? 'fade-left' : 'fade-right'}
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#BD6749] mb-6">
                    {group.eyebrow}
                  </p>
                  <div className="divide-y divide-dashed divide-[#DCD8CF] border-y border-dashed border-[#DCD8CF]">
                    {group.services.map((service) => (
                      <div key={service.name} className="py-5">
                        <h3 className="font-display text-2xl font-medium text-[#202421]">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-sm sm:text-[15.5px] text-[#69736C] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
