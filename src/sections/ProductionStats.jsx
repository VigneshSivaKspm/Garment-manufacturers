import React from 'react';
import { BRAND } from '../config/brand';
import { PRODUCTION_STATS } from '../data/manufacturing';

export default function ProductionStats() {
  return (
    <section
      aria-label="Illustrative production capabilities"
      className="section-rhythm-compact bg-[#193B32] text-[#FAF9F6] border-b border-[#E6DED0]/15"
    >
      <div className="atelier-container">
        <div
          data-aos="fade-in"
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-dashed border-[#E6DED0]/25"
        >
          <div>
            <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#BD6749] mb-2">
              Illustrative Production Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF9F6]">
              Scale Structured Around Apparel Consistency
            </h2>
          </div>
          <p className="font-mono-tech text-[11.5px] text-[#E6DED0]/75 max-w-md">
            {BRAND.notices.statsDisclaimer}
          </p>
        </div>

        {/* Balanced Editorial Row Layout (2-3 per row on mobile, 5-column row on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#E6DED0]/15 pt-8">
          {PRODUCTION_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="py-5 sm:py-4 px-2 sm:px-5 first:pl-0 flex flex-col justify-between"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#BD6749]">
                {stat.code} / METRIC
              </span>
              <p className="mt-3 font-display text-3xl sm:text-4xl xl:text-[42px] font-medium tracking-tight text-[#FAF9F6] leading-none">
                {stat.value}
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#E6DED0]/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Clearly Visible Bottom Disclaimer */}
        <div className="mt-8 pt-5 border-t border-dashed border-[#E6DED0]/20 text-center sm:text-left">
          <p className="text-xs text-[#E6DED0]/75">
            Disclaimer: {BRAND.notices.statsDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
