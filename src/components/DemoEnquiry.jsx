import React from 'react';
import { Info, Lock } from 'lucide-react';
import { BRAND } from '../config/brand';

const DEMO_FIELDS = [
  {
    id: 'demo-contact-person',
    label: 'Contact Person',
    placeholder: 'e.g., Arjun Sharma (Demo Preview)',
    type: 'text',
  },
  {
    id: 'demo-company-name',
    label: 'Company or Brand Name',
    placeholder: 'e.g., Northbound Apparel Co. (Demo Preview)',
    type: 'text',
  },
  {
    id: 'demo-business-email',
    label: 'Business Email',
    placeholder: 'name@company.example (Demo Preview)',
    type: 'email',
  },
  {
    id: 'demo-contact-number',
    label: 'Contact Number',
    placeholder: '+91 XXXXX XXXXX (Demo Preview)',
    type: 'tel',
  },
  {
    id: 'demo-garment-category',
    label: 'Garment Category',
    placeholder: "e.g., T-Shirts & Polo Wear / Streetwear / Uniforms",
    type: 'text',
  },
  {
    id: 'demo-preferred-fabric',
    label: 'Preferred Fabric',
    placeholder: 'e.g., 180 GSM Combed Cotton / 320 GSM Fleece',
    type: 'text',
  },
  {
    id: 'demo-estimated-quantity',
    label: 'Estimated Quantity',
    placeholder: 'Illustrative quantity reference only',
    type: 'text',
  },
  {
    id: 'demo-size-requirements',
    label: 'Size Requirements',
    placeholder: 'e.g., XS–XXL / Custom size grading',
    type: 'text',
  },
  {
    id: 'demo-branding-requirements',
    label: 'Branding Requirements',
    placeholder: 'e.g., Woven neck label, embroidery, hang tags',
    type: 'text',
  },
  {
    id: 'demo-timeline',
    label: 'Preferred Production Timeline',
    placeholder: 'Illustrative schedule preference',
    type: 'text',
  },
];

export default function DemoEnquiry() {
  return (
    <div className="bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] p-6 sm:p-8">
      {/* Explicit Static Non-Collecting Notice */}
      <div className="mb-6 p-4 rounded-[4px] bg-[#DDE8DF]/75 border border-[#193B32]/20 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#193B32] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-[13px] text-[#202421] leading-relaxed">
          <p className="font-semibold text-[#193B32]">
            {BRAND.notices.enquiryDisclaimer}
          </p>
          <p className="mt-1 text-[#69736C]">
            Fields below are disabled static presentation controls illustrating a typical B2B apparel production brief.
          </p>
        </div>
      </div>

      {/* Non-Collecting, Non-Submitting Presentation Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Demonstration garment production enquiry preview"
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEMO_FIELDS.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69736C] mb-1.5"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type={field.type}
                disabled
                readOnly
                placeholder={field.placeholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F0ECE5]/75 border border-[#DCD8CF] rounded-[4px] text-[#69736C] placeholder:text-[#69736C]/70 cursor-not-allowed"
              />
            </div>
          ))}
        </div>

        <div>
          <label
            htmlFor="demo-additional-info"
            className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69736C] mb-1.5"
          >
            Additional Information
          </label>
          <textarea
            id="demo-additional-info"
            rows={3}
            disabled
            readOnly
            placeholder="Notes on garment fit, packaging, colourways or reference tech-packs (demonstration field only)."
            className="w-full px-3.5 py-2.5 text-sm bg-[#F0ECE5]/75 border border-[#DCD8CF] rounded-[4px] text-[#69736C] placeholder:text-[#69736C]/70 cursor-not-allowed resize-none"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[4px] bg-[#193B32]/85 text-[#FAF9F6] text-sm font-medium border border-[#193B32] opacity-80 cursor-not-allowed"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Request Production Quote — Demo</span>
          </button>

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69736C]">
            Static Preview • No Data Stored
          </span>
        </div>
      </form>
    </div>
  );
}
