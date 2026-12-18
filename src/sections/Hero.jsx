import React from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#FAF9F6] border-b border-[#DCD8CF] overflow-hidden"
    >
      <div className="atelier-container pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Portion: Editorial Headline, Supporting Copy & CTAs */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-6 lg:pr-4">
            <div className="hero-reveal-1 inline-flex items-center gap-3">
              <span className="w-7 border-t border-dashed border-[#BD6749]" aria-hidden="true" />
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#BD6749] font-medium">
                The Modern Apparel Atelier
              </span>
            </div>

            <h1 className="hero-reveal-2 heading-hero font-medium text-[#202421]">
              From Your First Sketch
              <span className="block italic font-normal text-[#193B32] mt-1">
                to Your Next Collection.
              </span>
            </h1>

            <p className="hero-reveal-3 text-base sm:text-[17px] text-[#69736C] leading-relaxed max-w-xl">
              Bring your apparel vision to life with professional garment manufacturing,
              thoughtful product development and production solutions designed around your
              brand.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-reveal-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#collections"
                className="btn-atelier-primary px-6 py-3.5 text-sm"
              >
                <span>Explore Our Collections</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>

              <a
                href="#capabilities"
                className="btn-atelier-secondary px-6 py-3.5 text-sm"
              >
                <span>Discover Our Capabilities</span>
                <ArrowDownRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>

            {/* Supporting Service Line */}
            <div className="hero-reveal-4 pt-4 border-t border-dashed border-[#DCD8CF]">
              <p className="font-mono-tech text-xs tracking-[0.12em] uppercase text-[#69736C]">
                Product Development{' '}
                <span className="text-[#BD6749] mx-1.5" aria-hidden="true">
                  •
                </span>{' '}
                Private Label{' '}
                <span className="text-[#BD6749] mx-1.5" aria-hidden="true">
                  •
                </span>{' '}
                Bulk Manufacturing
              </p>
            </div>
          </div>

          {/* Centre & Right Portions: Two Complementary Editorial Photographic Panels */}
          <div className="lg:col-span-7 xl:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            {/* Centre Panel: Finished Garments on Atelier Rack */}
            <div className="sm:col-span-7 hero-mask-1">
              <div className="editorial-img-wrap relative aspect-[3/4] w-full border border-[#DCD8CF] shadow-[0_24px_48px_-28px_rgba(32,36,33,0.22)]">
                <img
                  src="/images/hero-rack.webp"
                  alt="Finished apparel garment presented on a minimalist studio clothing rack"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-[#FAF9F6]/92 backdrop-blur-[2px] border border-[#DCD8CF] rounded-[4px] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#193B32]">
                    01 / Finished Garments
                  </span>
                  <span className="text-xs font-medium text-[#202421]">
                    Atelier Rack Review
                  </span>
                </div>
              </div>
            </div>

            {/* Right Panel: Craftsmanship Behind the Garment */}
            <div className="sm:col-span-5 hero-mask-2 sm:pb-8">
              <div className="editorial-img-wrap relative aspect-[3/4] w-full border border-[#DCD8CF] shadow-[0_24px_48px_-28px_rgba(25,59,50,0.24)]">
                <img
                  src="/images/hero-sewing.webp"
                  alt="Close-up of industrial garment sewing machine stitching fabric in apparel workshop"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-[#171B19]/88 backdrop-blur-[2px] border border-[#E6DED0]/20 rounded-[4px] px-3 py-2">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#BD6749]">
                    02 / Production Craft
                  </span>
                  <span className="block text-xs text-[#FAF9F6] mt-0.5">
                    Precision Lockstitch Assembly
                  </span>
                </div>
              </div>

              {/* Subtle Editorial Callout Beneath Right Image */}
              <div className="hidden sm:block mt-4 pl-3 border-l-2 border-[#193B32]">
                <p className="text-xs text-[#69736C] leading-relaxed">
                  From pattern grading to final steam finishing—crafted for brands, retailers and international buyers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
