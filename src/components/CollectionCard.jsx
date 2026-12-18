import React from 'react';

export default function CollectionCard({ collection, index }) {
  const isOffset = index % 2 === 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 100, 240)}
      className={`group flex flex-col border-t border-[#DCD8CF] pt-6 ${
        isOffset ? 'lg:mt-12' : ''
      }`}
    >
      {/* Editorial Portrait Lookbook Frame */}
      <div className="editorial-img-wrap relative aspect-[3/4] w-full border border-[#DCD8CF]/80">
        <img
          src={collection.image}
          alt={collection.alt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-[#FAF9F6]/92 backdrop-blur-[2px] px-2.5 py-1 rounded-[4px] border border-[#DCD8CF]">
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#193B32]">
            {collection.number}
          </span>
        </div>
      </div>

      {/* Category Typography & Garment Breakdown */}
      <div className="pt-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD6749] mb-1.5">
            {collection.detailNote}
          </p>
          <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#202421] leading-snug group-hover:text-[#193B32] transition-colors">
            {collection.name}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#69736C] leading-relaxed">
            {collection.description}
          </p>
        </div>

        {/* Garment Styles Included */}
        <div className="mt-4 pt-4 border-t border-dashed border-[#DCD8CF]">
          <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#202421]">
            {collection.items.map((item, idx) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span>{item}</span>
                {idx < collection.items.length - 1 && (
                  <span className="text-[#BD6749]" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
