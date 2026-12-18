import React, { useEffect } from 'react';
import { X, ArrowUpRight, MapPin, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#171B19]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Side Panel */}
      <div className="relative z-10 w-full max-w-sm bg-[#FAF9F6] h-full flex flex-col justify-between border-l border-[#DCD8CF] shadow-2xl overflow-y-auto">
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCD8CF]">
            <a href="#home" onClick={onClose} className="rounded-[4px]">
              <BrandLogo variant="light" size="sm" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#DCD8CF] text-[#202421] hover:bg-[#F0ECE5] transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile navigation links" className="px-5 py-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#69736C] mb-4">
              Atelier Directory
            </p>
            <ul className="divide-y divide-dashed divide-[#DCD8CF]">
              {BRAND.navigation.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-3.5 text-base font-medium text-[#202421] hover:text-[#193B32] transition-colors"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs text-[#69736C]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl">{item.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#BD6749]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom CTA & Demo Contact */}
        <div className="px-5 py-6 bg-[#F0ECE5] border-t border-[#DCD8CF] space-y-4">
          <a
            href={BRAND.headerCta.href}
            onClick={onClose}
            className="btn-atelier-primary w-full px-5 py-3.5 text-sm"
          >
            <span>{BRAND.headerCta.label}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <div className="space-y-1.5 text-xs text-[#69736C]">
            <p className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#193B32]" aria-hidden="true" />
              <span>{BRAND.contact.address} (Demo)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0 text-[#193B32]" aria-hidden="true" />
              <span>{BRAND.contact.email}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
