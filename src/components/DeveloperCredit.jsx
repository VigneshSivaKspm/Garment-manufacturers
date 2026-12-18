import React from 'react';
import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="w-full border-t border-[#E6DED0]/12 pt-6 pb-2 text-center">
      <p className="text-xs sm:text-[13px] font-semibold tracking-[0.04em] whitespace-nowrap">
        <span className="text-[#E6DED0]/75">{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-bold inline-block"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
