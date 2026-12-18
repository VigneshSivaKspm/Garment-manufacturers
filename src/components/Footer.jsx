import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe, Instagram, Linkedin } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';

const COMPANY_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Quality', href: '#quality' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contact', href: '#contact' },
];

const COLLECTION_LINKS = [
  { label: "Men's Apparel", href: '#collections' },
  { label: "Women's Apparel", href: '#collections' },
  { label: 'Kidswear', href: '#collections' },
  { label: 'Sportswear', href: '#collections' },
  { label: 'Streetwear', href: '#collections' },
  { label: 'Corporate Uniforms', href: '#collections' },
];

const SOLUTION_LINKS = [
  { label: 'Private-Label Manufacturing', href: '#private-label' },
  { label: 'Custom Garments', href: '#customisation' },
  { label: 'Product Development', href: '#workflow' },
  { label: 'Sampling', href: '#workflow' },
  { label: 'Bulk Manufacturing', href: '#capabilities' },
];

export default function Footer() {
  return (
    <footer
      data-aos="fade-in"
      className="bg-[#171B19] text-[#E6DED0] border-t border-[#E6DED0]/15"
    >
      <div className="atelier-container pt-16 pb-8">
        {/* Top Stitch-Inspired Divider Header */}
        <div className="pb-12 border-b border-dashed border-[#E6DED0]/20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Area */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-block rounded-[4px]">
              <BrandLogo variant="dark" size="lg" showTagline />
            </a>
            <p className="text-sm text-[#E6DED0]/75 leading-relaxed max-w-sm">
              {BRAND.description}
            </p>
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#E6DED0]/55 mb-2.5">
                Social Channels — Demo Placeholders
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: Linkedin, label: 'LinkedIn (Demo Placeholder)' },
                  { icon: Instagram, label: 'Instagram (Demo Placeholder)' },
                  { icon: Globe, label: 'Corporate Portal (Demo Placeholder)' },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title={label}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#E6DED0]/20 text-[#E6DED0]/70 bg-[#FAF9F6]/5"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.18em] text-[#BD6749] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#E6DED0]/80 hover:text-[#FAF9F6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.18em] text-[#BD6749] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#E6DED0]/80 hover:text-[#FAF9F6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Solutions Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.18em] text-[#BD6749] mb-4">
              Business Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SOLUTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#E6DED0]/80 hover:text-[#FAF9F6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.18em] text-[#BD6749] mb-4">
              Contact (Demo)
            </h3>
            <ul className="space-y-3 text-xs sm:text-[13px] text-[#E6DED0]/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#BD6749] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#BD6749] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#BD6749] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#BD6749] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#E6DED0]/65">
          <p>Copyright © 2026 {BRAND.name}</p>
          <div className="flex items-center gap-5">
            <span>Privacy Policy — Demo</span>
            <span aria-hidden="true" className="text-[#E6DED0]/30">
              •
            </span>
            <span>Terms and Conditions — Demo</span>
          </div>
        </div>

        <p className="pb-6 text-center text-xs text-[#E6DED0]/60 max-w-3xl mx-auto leading-relaxed">
          {BRAND.notices.siteDisclaimer}
        </p>

        {/* Mandatory Developer Attribution at Absolute Bottom */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
