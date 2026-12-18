import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import GarmentSelector from '../components/GarmentSelector';
import { GARMENT_SPECS } from '../data/garmentSpecs';

export default function GarmentShowcase() {
  const [selectedId, setSelectedId] = useState(GARMENT_SPECS[0].id);

  return (
    <section
      id="specifications"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Interactive Specification Showcase"
            title="The Details Make the Difference."
            description="Select a garment concept below to inspect its demonstration photograph alongside fabric weight, construction, fit and branding specifications. All parameters are illustrative and customisable."
          />
        </div>

        <div data-aos="fade-up">
          <GarmentSelector
            garments={GARMENT_SPECS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
      </div>
    </section>
  );
}
