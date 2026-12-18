import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="bg-[#193B32] text-[#FAF9F6] border-b border-[#E6DED0]/15 overflow-hidden">
      <div className="atelier-container py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Dark Forest-Green Editorial Conversion Copy */}
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-7 border-t border-dashed border-[#BD6749]" aria-hidden="true" />
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#BD6749]">
                Start Your Production Concept
              </span>
            </div>

            <h2 className="heading-section font-medium text-[#FAF9F6]">
              The Next Great Clothing Brand
              <span className="block italic font-normal text-[#E6DED0] mt-1">
                Could Start With Your Idea.
              </span>
            </h2>

            <p className="text-base sm:text-[17px] text-[#E6DED0]/85 leading-relaxed max-w-xl">
              Explore garment development, private-label manufacturing and apparel
              production concepts designed around your clothing vision.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[4px] bg-[#BD6749] hover:bg-[#A45438] text-[#FAF9F6] text-sm font-medium transition-colors"
              >
                <span>Start Your Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[4px] border border-[#E6DED0]/35 hover:border-[#FAF9F6] text-[#FAF9F6] hover:bg-[#FAF9F6]/10 text-sm font-medium transition-colors"
              >
                <span>Explore Manufacturing Services</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Cinematic Organised Clothing Collection Photography */}
          <div data-aos="fade-left" className="lg:col-span-6">
            <div className="editorial-img-wrap relative aspect-[16/11] w-full border border-[#E6DED0]/20">
              <img
                src="/images/cta-collection.webp"
                alt="Curated garments arranged on a studio clothing rack in a bright atelier"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#171B19]/88 border border-[#E6DED0]/20 rounded-[4px] px-3.5 py-2">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#E6DED0]">
                  LEO Garments • Concept-to-Collection Demonstration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
