import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-rhythm bg-[#FAF9F6]"
    >
      <div className="atelier-container">
        <div className="mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Contact & Production Enquiry"
            title="Let's Discuss Your Next Collection."
            description="Explore how a B2B garment production brief is structured. All contact details, location visuals and enquiry controls below are static demonstration placeholders."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Demonstration Contact Info + Static Industrial Location Placeholder */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <div className="bg-[#F0ECE5] border border-[#DCD8CF] rounded-[6px] p-6 space-y-5">
              <div className="pb-4 border-b border-dashed border-[#DCD8CF]">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#BD6749]">
                  Demonstration Contact Information
                </p>
                <h3 className="font-display text-2xl font-medium text-[#202421] mt-1">
                  {BRAND.contact.businessName}
                </h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#193B32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#69736C]">
                      Address (Placeholder)
                    </span>
                    <span className="text-[#202421]">{BRAND.contact.address}</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#193B32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#69736C]">
                      Phone (Placeholder)
                    </span>
                    <span className="text-[#202421] font-mono-tech">{BRAND.contact.phone}</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#193B32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#69736C]">
                      Email (Placeholder)
                    </span>
                    <span className="text-[#202421]">{BRAND.contact.email}</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#193B32] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#69736C]">
                      Business Hours (Placeholder)
                    </span>
                    <span className="text-[#202421]">{BRAND.contact.hours}</span>
                  </div>
                </li>
              </ul>

              <p className="pt-3 border-t border-dashed border-[#DCD8CF] text-xs text-[#69736C]">
                {BRAND.contact.placeholderNotice}
              </p>
            </div>

            {/* Static Location Placeholder with Relevant Industrial Photograph (No Live Map) */}
            <div className="border border-[#DCD8CF] rounded-[6px] overflow-hidden bg-[#F0ECE5]">
              <div className="editorial-img-wrap aspect-[16/10] w-full rounded-none">
                <img
                  src="/images/contact-facility.webp"
                  alt="Illustrative garment production facility sewing station"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 border-t border-[#DCD8CF] flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#193B32]">
                  Static Location Visual — Tiruppur Demo Hub
                </span>
                <span className="text-xs text-[#69736C]">Illustrative Only</span>
              </div>
            </div>
          </div>

          {/* Right: Non-Collecting Demonstration Enquiry Interface */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
