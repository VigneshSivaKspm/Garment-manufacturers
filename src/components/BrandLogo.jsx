import React, { useState } from 'react';
import { BRAND } from '../config/brand';

export default function BrandLogo({
  variant = 'light',
  size = 'md',
  showTagline = false,
}) {
  const [imgSrc, setImgSrc] = useState(BRAND.logoLocal);

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const textColor =
    variant === 'dark' ? 'text-[#FAF9F6]' : 'text-[#202421]';
  const subTextColor =
    variant === 'dark' ? 'text-[#E6DED0]/75' : 'text-[#69736C]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src={imgSrc}
        onError={() => {
          if (imgSrc !== BRAND.logoFallbackUrl) {
            setImgSrc(BRAND.logoFallbackUrl);
          }
        }}
        alt={`${BRAND.name} official logo`}
        className={`${sizeClasses[size] || sizeClasses.md} shrink-0 object-contain`}
        loading="eager"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg sm:text-xl font-semibold tracking-tight ${textColor}`}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-[0.14em] uppercase ${subTextColor}`}
          >
            {BRAND.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
