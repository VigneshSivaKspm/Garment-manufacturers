import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PRIVATE_LABEL_SOLUTIONS } from '../data/manufacturing';

export default function PrivateLabel() {
  return (
    <section
      id="private-label"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Premium Still-Life Composition & Fictional Sample Label Spec */}
          <div data-aos="zoom-in" className="lg:col-span-6 space-y-5">
            <div className="editorial-img-wrap relative aspect-[4/3] w-full border border-[#DCD8CF]">
              <img
                src="/images/private-label.webp"
                alt="Minimalist hang tags and private-label garment branding detail"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tasteful Fictional Sample Specification Card */}
            <div className="bg-[#F0ECE5] border border-[#DCD8CF] rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#BD6749]">
                  Illustrative Private-Label Spec Sheet
                </p>
                <p className="font-display text-lg font-medium text-[#202421] mt-0.5">
                  ATELIER CONCEPT — WOVEN DAMASK NECK LABEL
                </p>
                <p className="text-xs text-[#69736C] mt-1">
                  Fictional sample label configuration • Folded kraft hang tag &amp; custom poly/paper sleeve
                </p>
              </div>
              <span className="font-mono-tech text-xs px-3 py-1.5 bg-[#FAF9F6] border border-[#DCD8CF] rounded-[4px] text-[#193B32] shrink-0">
                DEMO-PL-01
              </span>
            </div>
          </div>

          {/* Right: Conversion-Focused Private-Label Solutions */}
          <div data-aos="fade-left" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Private-Label Garment Manufacturing"
              title="Your Brand. Your Identity. Our Manufacturing Approach."
              description="Whether developing your first apparel collection or expanding an established clothing line, explore flexible manufacturing concepts designed around your brand's identity."
            />

            <div className="pt-4 border-t border-dashed border-[#DCD8CF]">
              <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#69736C] mb-4">
                Private-Label Solutions Portfolio
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {PRIVATE_LABEL_SOLUTIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm sm:text-[15px] text-[#202421]"
                  >
                    <span className="w-5 h-5 rounded-[4px] bg-[#DDE8DF] text-[#193B32] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-atelier-primary px-7 py-3.5 text-sm"
              >
                <span>Build Your Clothing Brand</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#69736C]">
                Navigates to the demonstration enquiry preview.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
