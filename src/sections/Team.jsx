import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { BRAND } from '../config/brand';
import { TEAM_PROFILES } from '../data/team';

export default function Team() {
  return (
    <section
      id="team"
      className="section-rhythm bg-[#F0ECE5] border-b border-[#DCD8CF]"
    >
      <div className="atelier-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Manufacturing Team"
            title="People Behind the Product."
            description="Key functional roles spanning production coordination, pattern development, quality inspection and B2B client support."
          />

          <div className="inline-flex items-center px-3.5 py-2 rounded-[4px] bg-[#FAF9F6] border border-[#BD6749]/40">
            <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#BD6749] font-medium">
              {BRAND.notices.teamDisclaimer}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] overflow-hidden flex flex-col"
            >
              <div className="editorial-img-wrap aspect-[3/4] w-full rounded-none border-b border-[#DCD8CF]">
                <img
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD6749]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#202421]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#69736C] leading-relaxed">
                    {member.responsibility}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-dashed border-[#DCD8CF] font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#69736C]">
                  Sample Role Profile
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
