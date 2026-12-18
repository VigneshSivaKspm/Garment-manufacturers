import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#DCD8CF] border-y border-[#DCD8CF]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const triggerId = `${item.id}-trigger`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="w-full py-5 flex items-start justify-between gap-4 text-left group focus-visible:outline-[#193B32]"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-[#BD6749] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-medium text-[#202421] group-hover:text-[#193B32] transition-colors">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 w-7 h-7 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#193B32] border-[#193B32] text-[#FAF9F6]'
                      : 'bg-transparent border-[#DCD8CF] text-[#202421] group-hover:border-[#193B32]'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pl-8 sm:pl-9 pr-4 text-sm sm:text-[15.5px] text-[#69736C] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
