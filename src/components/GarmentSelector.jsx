import React from 'react';
import { Layers, Ruler } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function GarmentSelector({ garments, selectedId, onSelect }) {
  const activeGarment =
    garments.find((item) => item.id === selectedId) || garments[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left: Selector List + Interactive Tech Panel */}
      <div className="lg:col-span-6 space-y-6">
        {/* Garment Concept Selector */}
        <div>
          <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#69736C] mb-3">
            Select Garment Concept
          </p>
          <div
            role="tablist"
            aria-label="Garment specifications"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
          >
            {garments.map((garment) => {
              const isSelected = garment.id === activeGarment.id;
              return (
                <button
                  key={garment.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelect(garment.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-[4px] border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#193B32] text-[#FAF9F6] border-[#193B32]'
                      : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#193B32]/60 hover:bg-[#F0ECE5]'
                  }`}
                >
                  <div>
                    <span className="block font-display text-lg font-medium leading-tight">
                      {garment.name}
                    </span>
                    <span
                      className={`block mt-0.5 text-xs ${
                        isSelected ? 'text-[#E6DED0]/80' : 'text-[#69736C]'
                      }`}
                    >
                      {garment.category}
                    </span>
                  </div>
                  <span
                    className={`font-mono-tech text-[11px] tracking-[0.12em] shrink-0 px-2 py-0.5 rounded-[4px] border ${
                      isSelected
                        ? 'border-[#E6DED0]/35 text-[#E6DED0]'
                        : 'border-[#DCD8CF] text-[#69736C]'
                    }`}
                  >
                    {garment.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Specification Sheet */}
        <div
          role="tabpanel"
          aria-label={`${activeGarment.name} specifications`}
          className="bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-[#DCD8CF]">
            <div className="flex items-center gap-2.5">
              <Ruler className="w-4 h-4 text-[#BD6749]" aria-hidden="true" />
              <h3 className="font-display text-xl sm:text-2xl font-medium text-[#202421]">
                {activeGarment.name}
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 bg-[#DDE8DF] text-[#193B32] rounded-[4px]">
              Illustrative Spec
            </span>
          </div>

          <p className="mt-3 text-sm text-[#69736C] leading-relaxed">
            {activeGarment.summary}
          </p>

          <dl className="mt-5 divide-y divide-[#DCD8CF]/80">
            {activeGarment.specs.map((row) => (
              <div
                key={row.label}
                className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
              >
                <dt className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#69736C] shrink-0">
                  {row.label}
                </dt>
                <dd className="text-right font-medium text-[#202421]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 pt-4 border-t border-dashed border-[#DCD8CF] flex items-start gap-2.5 text-xs text-[#69736C]">
            <Layers className="w-4 h-4 text-[#193B32] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[#202421] font-medium">{activeGarment.stitchNotes}</p>
              <p className="mt-1">{BRAND.notices.specsDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: High-Resolution Apparel Demonstration Photograph */}
      <div className="lg:col-span-6">
        <div className="editorial-img-wrap relative aspect-[4/5] w-full border border-[#DCD8CF]">
          <img
            key={activeGarment.id}
            src={activeGarment.image}
            alt={activeGarment.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-[#FAF9F6]/94 backdrop-blur-[3px] border border-[#DCD8CF] rounded-[4px] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD6749]">
                {activeGarment.code} • Customisable Example
              </p>
              <p className="font-display text-lg font-medium text-[#202421]">
                {activeGarment.name}
              </p>
            </div>
            <span className="font-mono-tech text-xs text-[#193B32] bg-[#DDE8DF] px-2.5 py-1 rounded-[4px]">
              {activeGarment.specs.find((s) => s.label === 'GSM')?.value}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
