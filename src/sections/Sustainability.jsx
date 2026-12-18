import React from 'react';
import { Leaf } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SUSTAINABILITY_PRIORITIES } from '../data/manufacturing';

export default function Sustainability() {
  return (
    <section
      id="sustainability"
      className="section-rhythm bg-[#DDE8DF] border-b border-[#193B32]/15"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Editorial Copy & Illustrative Operational Priorities */}
          <div data-aos="fade-right" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Responsible Apparel Production"
              title="A More Thoughtful Approach to Making Clothes."
              description="Our demonstration framework highlights practical operational priorities—focused on careful fabric utilisation, workplace attentiveness and durable garment construction."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {SUSTAINABILITY_PRIORITIES.map((priority) => (
                <div
                  key={priority}
                  className="bg-[#FAF9F6]/85 border border-[#193B32]/15 rounded-[4px] px-4 py-3.5 flex items-start gap-3"
                >
                  <Leaf
                    className="w-4 h-4 text-[#193B32] shrink-0 mt-0.5 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#202421]">
                    {priority}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#202421]/75 border-l-2 border-[#193B32] pl-3">
              These points represent illustrative operational priorities within a modern apparel production concept and do not imply verified environmental certifications.
            </p>
          </div>

          {/* Right: Two Calming Editorial Photographs */}
          <div
            data-aos="fade-left"
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
          >
            <div className="sm:col-span-7">
              <div className="editorial-img-wrap aspect-[3/4] w-full border border-[#193B32]/20">
                <img
                  src="/images/sustain-workspace.webp"
                  alt="Organised garment studio workspace with natural lighting and sewing equipment"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="sm:col-span-5 space-y-5">
              <div className="editorial-img-wrap aspect-square w-full border border-[#193B32]/20">
                <img
                  src="/images/sustain-fabric.webp"
                  alt="Prepared cotton fabric rolls and cutting shears arranged neatly for minimal offcut waste"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#FAF9F6]/80 border border-[#193B32]/15 rounded-[4px] p-4">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#193B32]">
                  Marker &amp; Cut Planning
                </p>
                <p className="mt-1 text-xs text-[#69736C] leading-relaxed">
                  Thoughtful marker layouts help reduce unnecessary fabric remnants across seasonal production runs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
