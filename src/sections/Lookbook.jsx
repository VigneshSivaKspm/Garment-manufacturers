import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import { LOOKBOOK_ITEMS } from '../data/manufacturing';

export default function Lookbook() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % LOOKBOOK_ITEMS.length
    );
  };

  return (
    <section
      id="lookbook"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Garment Collection Lookbook"
            title="Craftsmanship in Every Collection."
            description="Twelve editorial perspectives spanning menswear, womenswear, kidswear, sportswear, uniforms, streetwear, stitching craft, decoration and private-label finishing."
          />
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#69736C] shrink-0">
            Select any plate to inspect
          </p>
        </div>

        {/* Editorial Masonry-Inspired Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {LOOKBOOK_ITEMS.map((item, idx) => {
            const aspectClass =
              item.layout === 'portrait'
                ? 'aspect-[3/4]'
                : item.layout === 'landscape'
                ? 'aspect-[4/3]'
                : 'aspect-square';

            return (
              <figure
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 90, 200)}
                className="break-inside-avoid group border border-[#DCD8CF] rounded-[6px] bg-[#F0ECE5]/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open lookbook plate: ${item.category}`}
                  className="relative block w-full text-left focus-visible:outline-[#193B32]"
                >
                  <div className={`editorial-img-wrap ${aspectClass} w-full rounded-none`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-[4px] bg-[#FAF9F6]/90 border border-[#DCD8CF] flex items-center justify-center text-[#202421] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>
                <figcaption className="p-4 border-t border-[#DCD8CF] bg-[#FAF9F6]">
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[#BD6749]">
                    Plate {String(idx + 1).padStart(2, '0')} • {item.category}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#202421] leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={LOOKBOOK_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
