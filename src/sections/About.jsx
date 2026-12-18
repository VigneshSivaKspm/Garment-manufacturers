import React from 'react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Large Editorial Portrait of Garment Production Workspace */}
          <div
            data-aos="fade-right"
            className="lg:col-span-5"
          >
            <div className="editorial-img-wrap aspect-[3/4] w-full border border-[#DCD8CF]">
              <img
                src="/images/about-workspace.webp"
                alt="Garment manufacturing studio with sewing machine and tailoring dress form"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#69736C]">
              Atelier Study — Pattern, Stitching &amp; Sample Review
            </p>
          </div>

          {/* Right: Magazine Editorial Column + Smaller Detailed Stitching Photo */}
          <div
            data-aos="fade-left"
            className="lg:col-span-7 space-y-8"
          >
            <SectionHeading
              eyebrow="About LEO Garments"
              title="Behind Every Great Garment Is Great Manufacturing."
            />

            <div className="space-y-4 text-base sm:text-[17px] text-[#202421]/90 leading-relaxed max-w-2xl">
              <p>
                LEO Garments represents a modern apparel manufacturing concept built
                around craftsmanship, structured production processes and
                customer-focused product development.
              </p>
              <p>
                From fabric selection and pattern development to cutting, stitching,
                finishing and packaging, our manufacturing approach demonstrates the
                attention to detail required to transform clothing ideas into finished
                apparel.
              </p>
              <p className="text-[#69736C]">
                Designed for fashion labels, retailers, wholesalers and growing
                clothing businesses, our garment manufacturing philosophy focuses on
                consistent construction, practical customisation and dependable
                production planning.
              </p>
            </div>

            {/* Thin Horizontal Divider + Mission & Vision */}
            <div className="pt-8 border-t border-[#DCD8CF] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#BD6749] mb-2">
                  Mission
                </p>
                <p className="text-sm sm:text-[15px] text-[#202421] leading-relaxed">
                  To demonstrate a manufacturing approach that transforms creative
                  apparel ideas into professionally developed garments.
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.16em] text-[#BD6749] mb-2">
                  Vision
                </p>
                <p className="text-sm sm:text-[15px] text-[#202421] leading-relaxed">
                  To represent a forward-thinking apparel manufacturing partner
                  focused on innovation, quality and long-term business relationships.
                </p>
              </div>
            </div>

            {/* Smaller Photograph Showing Detailed Professional Stitching */}
            <div className="pt-6 border-t border-dashed border-[#DCD8CF] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 editorial-img-wrap aspect-[16/10] border border-[#DCD8CF]">
                <img
                  src="/images/about-stitching.webp"
                  alt="Close-up of precision sewing machine needle and seam construction"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-6 space-y-2">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#193B32]">
                  Seam &amp; Tension Discipline
                </p>
                <p className="text-sm text-[#69736C] leading-relaxed">
                  Balanced stitch density, clean seam allowances and reinforced stress points keep every silhouette consistent from prototype to bulk production.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
