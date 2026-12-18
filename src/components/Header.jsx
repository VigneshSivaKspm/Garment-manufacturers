import React, { useEffect, useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FAF9F6]/96 backdrop-blur-sm border-[#DCD8CF] shadow-[0_6px_24px_-18px_rgba(32,36,33,0.18)] py-2.5'
            : 'bg-[#FAF9F6] border-[#DCD8CF]/80 py-4'
        }`}
      >
        <div className="atelier-container flex items-center justify-between gap-4">
          {/* Left: Official Logo + LEO Garments Lockup */}
          <a
            href="#home"
            className="shrink-0 rounded-[4px] focus-visible:outline-[#193B32]"
            aria-label={`${BRAND.name} — Return to top`}
          >
            <BrandLogo variant="light" size={scrolled ? 'sm' : 'md'} />
          </a>

          {/* Centre: Refined Horizontal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {BRAND.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-[13.5px] font-medium tracking-[0.02em] text-[#202421] hover:text-[#193B32] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#BD6749] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Primary Quotation CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={BRAND.headerCta.href}
              className="hidden lg:inline-flex btn-atelier-primary px-5 py-2.5 text-[13.5px]"
            >
              <span>{BRAND.headerCta.label}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#DCD8CF] bg-[#FAF9F6] text-[#202421] hover:border-[#193B32] hover:bg-[#F0ECE5] transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
