import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl';
  const eyebrowColor = dark ? 'text-[#BD6749]' : 'text-[#BD6749]';
  const titleColor = dark ? 'text-[#FAF9F6]' : 'text-[#202421]';
  const descColor = dark ? 'text-[#E6DED0]/85' : 'text-[#69736C]';
  const ruleColor = dark ? 'border-[#E6DED0]/25' : 'border-[#DCD8CF]';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 mb-4 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span
            className={`w-6 border-t border-dashed ${ruleColor}`}
            aria-hidden="true"
          />
          <span
            className={`font-mono-tech text-[11.5px] uppercase tracking-[0.2em] font-medium ${eyebrowColor}`}
          >
            {eyebrow}
          </span>
          {align === 'center' && (
            <span
              className={`w-6 border-t border-dashed ${ruleColor}`}
              aria-hidden="true"
            />
          )}
        </div>
      )}
      <h2 className={`heading-section font-medium ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base sm:text-[17px] leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
