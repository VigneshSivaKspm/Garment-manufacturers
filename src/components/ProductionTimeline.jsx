import React from 'react';

export default function ProductionTimeline({ stages }) {
  return (
    <div className="relative">
      {/* Horizontal Storyboard on Desktop (4-col 2-row connected flow) & Vertical Sequence on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 relative">
        {stages.map((item, idx) => (
          <article
            key={item.stage}
            data-aos="fade-up"
            data-aos-delay={Math.min((idx % 4) * 90, 270)}
            className="relative flex flex-col"
          >
            {/* Stitching-inspired connector on desktop between columns */}
            {idx % 4 !== 3 && (
              <span
                aria-hidden="true"
                className="hidden lg:block absolute top-4 -right-6 w-6 border-t border-dashed border-[#BD6749]/65"
              />
            )}

            {/* Vertical stitched connector on mobile */}
            {idx < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="sm:hidden absolute left-4 top-9 bottom-[-2.5rem] border-l border-dashed border-[#DCD8CF]"
              />
            )}

            {/* Stage Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-[4px] bg-[#193B32] text-[#FAF9F6] font-mono-tech text-xs font-medium shrink-0">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#BD6749]">
                  {item.stage}
                </p>
                <h3 className="font-display text-xl font-medium text-[#202421] leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Stage Image */}
            <div className="editorial-img-wrap aspect-[4/3] w-full border border-[#DCD8CF]">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Stage Caption */}
            <p className="mt-3.5 text-sm text-[#69736C] leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
