import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ProductionTimeline from '../components/ProductionTimeline';
import { DEVELOPMENT_WORKFLOW } from '../data/manufacturing';

export default function ProductDevelopment() {
  return (
    <section
      id="workflow"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Product Development Workflow"
            title="Your Idea, Made Real."
            description="Follow an eight-stage garment development journey illustrating how an initial design brief progresses through sampling, cutting, sewing, inspection and commercial dispatch."
          />
        </div>

        <ProductionTimeline stages={DEVELOPMENT_WORKFLOW} />
      </div>
    </section>
  );
}
