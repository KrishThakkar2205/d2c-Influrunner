import { motion } from 'motion/react';
import { MEDIA_ASSETS, WHY_INFLURUNNER } from '../data/influrunnerData';
import { ResilientImage } from './ResilientImage';

export function WhyInfluRunnerSection() {
  return (
    <section
      id="about"
      className="bg-[#F6F3EE] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Studio Identity & Editorial Photo */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
                Why InfluRunner
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] text-balance sm:text-4xl lg:text-[3rem]">
                Part Creative Studio. Part Growth Partner.
              </h2>
              <p className="mt-5 max-w-[46ch] text-sm leading-[1.7] text-[#1A1A1A]/75 sm:text-base">
                Rooted in Ahmedabad and Gujarat&apos;s entrepreneurial ecosystem
                and built for ambitious consumer brands across India, InfluRunner
                bridges the gap between design-led brand studios and commercial
                performance agencies.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-sm border border-[#1A1A1A]/12 bg-[#EAEAEA]">
              <div className="aspect-[16/10] w-full">
                <ResilientImage
                  src={MEDIA_ASSETS.wellnessStudio.src}
                  alt={MEDIA_ASSETS.wellnessStudio.alt}
                  fallbackLabel="InfluRunner Creative Production Studio"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 bg-[#FFFFFF] px-5 py-4 text-xs text-[#1A1A1A]/70">
                <span className="font-semibold text-[#1A1A1A]">
                  Ahmedabad · Gujarat · India
                </span>
                <span>Exclusively D2C &amp; Consumer Brands</span>
              </div>
            </div>
          </div>

          {/* Right Six Pillars — Hairline-Divided Editorial Ledger */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 divide-y divide-[#1A1A1A]/12 border-y border-[#1A1A1A]/12">
              {WHY_INFLURUNNER.map((point, index) => (
                <motion.div
                  key={point.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-1">
                    <span className="font-display text-sm font-bold text-[#E8500A] tabular-nums">
                      {point.number}.
                    </span>
                  </div>
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#1A1A1A] sm:text-xl">
                      {point.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-[1.68] text-[#1A1A1A]/75">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
