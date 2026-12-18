import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CollectionCard from '../components/CollectionCard';
import { COLLECTION_FILTERS, COLLECTIONS } from '../data/collections';

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState('All Collections');

  const filteredCollections =
    activeFilter === 'All Collections'
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.filterTags.includes(activeFilter));

  return (
    <section
      id="collections"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Apparel Collections"
            title="Made for the Brands of Tomorrow."
            description="Discover a versatile garment manufacturing portfolio covering everyday essentials, contemporary fashion, functional apparel and custom brand collections."
          />

          <div className="shrink-0">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#69736C]">
              Showing {String(filteredCollections.length).padStart(2, '0')} of{' '}
              {String(COLLECTIONS.length).padStart(2, '0')} Categories
            </p>
          </div>
        </div>

        {/* Accessible Frontend Filtering Tabs */}
        <div
          role="tablist"
          aria-label="Filter apparel collections by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#DCD8CF]"
        >
          {COLLECTION_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[4px] border transition-colors ${
                  isActive
                    ? 'bg-[#193B32] text-[#FAF9F6] border-[#193B32]'
                    : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#193B32] hover:bg-[#E6DED0]/50'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Editorial Lookbook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
          {filteredCollections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
