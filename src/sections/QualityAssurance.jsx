import React from 'react';
import { Ruler, Scissors, Eye, CheckSquare } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { QUALITY_PARAMETERS } from '../data/manufacturing';

export default function QualityAssurance() {
  return (
    <section
      id="quality"
      className="section-rhythm bg-[#FAF9F6] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Technical Inspection Imagery + Key Focus Points */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Quality Control & Inspection"
              title="Quality You Can See in Every Seam."
              description="Structured garment evaluation across fabric appearance, dimensional tolerances, seam construction, colour matching and final presentation."
            />

            <div className="editorial-img-wrap aspect-[4/3] w-full border border-[#DCD8CF]">
              <img
                src="/images/quality-inspect.webp"
                alt="Garment measurement and quality inspection process in atelier"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Eye, label: 'Surface Check' },
                { icon: Ruler, label: 'Spec Tolerance' },
                { icon: Scissors, label: 'Seam Finish' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="p-3.5 bg-[#F0ECE5] border border-[#DCD8CF] rounded-[4px] flex flex-col items-start gap-2"
                >
                  <Icon className="w-4 h-4 text-[#193B32] stroke-[1.75]" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#202421]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Technical Inspection Parameter Table (No Fake Certifications) */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="bg-[#F0ECE5] border border-[#DCD8CF] rounded-[6px] overflow-hidden">
              <div className="px-5 sm:px-6 py-4 bg-[#193B32] text-[#FAF9F6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CheckSquare className="w-4 h-4 text-[#BD6749]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em]">
                    Illustrative Inspection Parameters
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#E6DED0]/80">
                  9 Checkpoints • Demo Protocol
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#DCD8CF] bg-[#FAF9F6] text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#69736C]">
                      <th className="py-3.5 px-5">Quality Parameter</th>
                      <th className="py-3.5 px-5">Inspection Purpose</th>
                      <th className="py-3.5 px-5 hidden sm:table-cell text-right">
                        Stage Focus
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCD8CF] bg-[#FAF9F6]/75 text-sm">
                    {QUALITY_PARAMETERS.map((row, idx) => (
                      <tr
                        key={row.parameter}
                        className="hover:bg-[#DDE8DF]/40 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-medium text-[#202421] whitespace-nowrap">
                          <span className="font-mono-tech text-[11px] text-[#BD6749] mr-2.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {row.parameter}
                        </td>
                        <td className="py-3.5 px-5 text-[#69736C]">
                          {row.purpose}
                        </td>
                        <td className="py-3.5 px-5 hidden sm:table-cell text-right font-mono-tech text-xs text-[#193B32] whitespace-nowrap">
                          {row.checkpoint}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-5 sm:px-6 py-3.5 bg-[#F0ECE5] border-t border-[#DCD8CF]">
                <p className="text-xs text-[#69736C]">
                  Note: Inspection parameters represent illustrative garment evaluation practices and do not constitute third-party certification or laboratory accreditation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
