import React from 'react';
import { Check } from 'lucide-react';

export default function ColourSwatches({ colours, selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="radiogroup" aria-label="Illustrative garment colour concepts">
      {colours.map((colour) => {
        const active = colour.id === selectedId;
        return (
          <button
            key={colour.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(colour.id)}
            className={`group flex items-center gap-3 p-2.5 rounded-[4px] border text-left transition-all ${
              active
                ? 'border-[#193B32] bg-[#FAF9F6] shadow-sm'
                : 'border-[#DCD8CF] bg-[#FAF9F6]/70 hover:border-[#193B32]/50 hover:bg-[#FAF9F6]'
            }`}
          >
            <span
              className="w-8 h-8 rounded-[4px] shrink-0 border border-black/15 flex items-center justify-center transition-transform group-hover:scale-105"
              style={{ backgroundColor: colour.hex }}
            >
              {active && (
                <Check
                  className={`w-4 h-4 ${
                    colour.textDark ? 'text-[#202421]' : 'text-[#FAF9F6]'
                  }`}
                  aria-hidden="true"
                />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-[#202421] truncate">
                {colour.name}
              </span>
              <span className="block font-mono-tech text-[10.5px] uppercase text-[#69736C]">
                {colour.hex}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
