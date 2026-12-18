import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ColourSwatches from '../components/ColourSwatches';
import { BRAND } from '../config/brand';
import {
  FABRIC_OPTIONS,
  COLOUR_CONCEPTS,
  FIT_OPTIONS,
  BRANDING_OPTIONS,
  FINISHING_OPTIONS,
} from '../data/customisation';

export default function Customisation() {
  const [selectedFabricId, setSelectedFabricId] = useState(FABRIC_OPTIONS[0].id);
  const [selectedColourId, setSelectedColourId] = useState(COLOUR_CONCEPTS[7].id); // Terracotta default
  const [selectedFitId, setSelectedFitId] = useState(FIT_OPTIONS[1].id);
  const [selectedBranding, setSelectedBranding] = useState(BRANDING_OPTIONS[1]);
  const [selectedFinishing, setSelectedFinishing] = useState(FINISHING_OPTIONS[0]);

  const activeFabric =
    FABRIC_OPTIONS.find((f) => f.id === selectedFabricId) || FABRIC_OPTIONS[0];
  const activeColour =
    COLOUR_CONCEPTS.find((c) => c.id === selectedColourId) || COLOUR_CONCEPTS[0];
  const activeFit =
    FIT_OPTIONS.find((f) => f.id === selectedFitId) || FIT_OPTIONS[0];

  return (
    <section
      id="customisation"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Apparel Customisation Studio"
            title="Every Detail, Tailored to Your Vision."
            description="Explore illustrative fabric bases, seasonal colourways, garment fits, brand decoration methods and trim finishing options using the static concept selector below."
          />
          <p className="font-mono-tech text-[11px] text-[#69736C] max-w-sm border-l-2 border-[#193B32] pl-3">
            {BRAND.notices.customisationDisclaimer}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Static Visual Selection Controls */}
          <div data-aos="fade-right" className="lg:col-span-7 space-y-8">
            {/* 1. Fabric Options */}
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#69736C] mb-3">
                01 / Fabric Options
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FABRIC_OPTIONS.map((fabric) => {
                  const active = fabric.id === activeFabric.id;
                  return (
                    <button
                      key={fabric.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFabricId(fabric.id)}
                      className={`p-3.5 rounded-[4px] border text-left transition-all ${
                        active
                          ? 'bg-[#193B32] text-[#FAF9F6] border-[#193B32]'
                          : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#193B32]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-sm">{fabric.name}</span>
                        <span
                          className={`font-mono-tech text-[11px] ${
                            active ? 'text-[#E6DED0]' : 'text-[#BD6749]'
                          }`}
                        >
                          {fabric.weight}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#E6DED0]/80' : 'text-[#69736C]'
                        }`}
                      >
                        {fabric.useCase}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Colour Concepts */}
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#69736C] mb-3">
                02 / Colour Concepts
              </h3>
              <ColourSwatches
                colours={COLOUR_CONCEPTS}
                selectedId={selectedColourId}
                onSelect={setSelectedColourId}
              />
            </div>

            {/* 3. Fit Options */}
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#69736C] mb-3">
                03 / Fit Options
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {FIT_OPTIONS.map((fit) => {
                  const active = fit.id === activeFit.id;
                  return (
                    <button
                      key={fit.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFitId(fit.id)}
                      className={`px-3.5 py-2.5 rounded-[4px] border text-sm font-medium transition-all ${
                        active
                          ? 'bg-[#193B32] text-[#FAF9F6] border-[#193B32]'
                          : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#193B32]/60'
                      }`}
                    >
                      {fit.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 & 5. Branding & Finishing Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#69736C] mb-3">
                  04 / Branding Options
                </h3>
                <div className="flex flex-wrap gap-2">
                  {BRANDING_OPTIONS.map((option) => {
                    const active = selectedBranding === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedBranding(option)}
                        className={`px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#BD6749] text-[#FAF9F6] border-[#BD6749]'
                            : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#BD6749]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#69736C] mb-3">
                  05 / Finishing Options
                </h3>
                <div className="flex flex-wrap gap-2">
                  {FINISHING_OPTIONS.map((option) => {
                    const active = selectedFinishing === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedFinishing(option)}
                        className={`px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#BD6749] text-[#FAF9F6] border-[#BD6749]'
                            : 'bg-[#FAF9F6] text-[#202421] border-[#DCD8CF] hover:border-[#BD6749]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Static Visual Specification Summary Card */}
          <div data-aos="fade-left" className="lg:col-span-5">
            <div className="bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] overflow-hidden sticky top-24">
              {/* Swatch Preview Banner */}
              <div
                className="h-44 sm:h-52 p-6 flex flex-col justify-between transition-colors duration-300 border-b border-[#DCD8CF]"
                style={{ backgroundColor: activeColour.hex }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-tech text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-[4px] border ${
                      activeColour.textDark
                        ? 'border-[#202421]/25 text-[#202421] bg-white/60'
                        : 'border-white/25 text-[#FAF9F6] bg-black/25'
                    }`}
                  >
                    Illustrative Concept Board
                  </span>
                  <span
                    className={`font-mono-tech text-xs ${
                      activeColour.textDark ? 'text-[#202421]' : 'text-[#FAF9F6]'
                    }`}
                  >
                    {activeColour.hex}
                  </span>
                </div>

                <div>
                  <p
                    className={`font-display text-2xl sm:text-3xl font-medium ${
                      activeColour.textDark ? 'text-[#202421]' : 'text-[#FAF9F6]'
                    }`}
                  >
                    {activeColour.name} — {activeFabric.name}
                  </p>
                </div>
              </div>

              {/* Selected Concept Specification Readout */}
              <div className="p-6 space-y-4">
                <dl className="divide-y divide-dashed divide-[#DCD8CF] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono-tech text-xs uppercase text-[#69736C]">
                      Fabric Base
                    </dt>
                    <dd className="font-medium text-[#202421] text-right">
                      {activeFabric.name} ({activeFabric.weight})
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono-tech text-xs uppercase text-[#69736C]">
                      Colourway
                    </dt>
                    <dd className="font-medium text-[#202421] text-right">
                      {activeColour.name}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono-tech text-xs uppercase text-[#69736C]">
                      Silhouette Fit
                    </dt>
                    <dd className="font-medium text-[#202421] text-right">
                      {activeFit.name}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono-tech text-xs uppercase text-[#69736C]">
                      Brand Decoration
                    </dt>
                    <dd className="font-medium text-[#202421] text-right">
                      {selectedBranding}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono-tech text-xs uppercase text-[#69736C]">
                      Garment Finishing
                    </dt>
                    <dd className="font-medium text-[#202421] text-right">
                      {selectedFinishing}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-[#69736C] bg-[#F0ECE5] p-3 rounded-[4px] border border-[#DCD8CF]">
                  {activeFit.note}. {BRAND.notices.customisationDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
