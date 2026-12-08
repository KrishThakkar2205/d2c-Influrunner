import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRIES } from '../data/influrunnerData';
import { ResilientImage } from './ResilientImage';

interface IndustriesSectionProps {
  onSelectIndustryForBrief: (industryName: string) => void;
}

export function IndustriesSection({
  onSelectIndustryForBrief,
}: IndustriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = INDUSTRIES[activeIndex];

  return (
    <section
      id="industries"
      className="bg-[#F6F3EE] py-20 sm:py-24 lg:py-32 border-t border-[#1A1A1A]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
              Industries We Work With
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] text-balance sm:text-4xl lg:text-[3.1rem]">
              Built For Modern Consumer Categories.
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-[1.65] text-[#1A1A1A]/70 sm:text-base">
            Every consumer vertical buys differently. We shape visual taste,
            creator casting, and acquisition funnels around how shoppers
            actually discover and trust your category.
          </p>
        </div>

        {/* Interactive Split Editorial Stage */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Category Selector */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div
              role="tablist"
              aria-label="Consumer brand industries"
              className="divide-y divide-[#1A1A1A]/12 border-y border-[#1A1A1A]/12"
            >
              {INDUSTRIES.map((industry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={industry.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 cursor-pointer sm:py-6"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-display text-xs font-semibold tabular-nums transition-colors sm:text-sm ${
                          isActive
                            ? 'text-[#E8500A]'
                            : 'text-[#1A1A1A]/35 group-hover:text-[#1A1A1A]/70'
                        }`}
                      >
                        {industry.number}.
                      </span>
                      <span
                        className={`font-display text-2xl font-bold tracking-[-0.03em] transition-all duration-150 sm:text-3xl lg:text-[2.15rem] ${
                          isActive
                            ? 'translate-x-1.5 text-[#1A1A1A]'
                            : 'text-[#1A1A1A]/45 group-hover:text-[#1A1A1A]'
                        }`}
                      >
                        {industry.name}
                      </span>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 transition-all duration-150 ${
                        isActive
                          ? 'text-[#E8500A] translate-x-0 opacity-100'
                          : 'text-[#1A1A1A]/30 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Category Editorial Detail Block */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-display text-xl font-bold tracking-tight text-[#1A1A1A]">
                    {activeIndustry.headline}
                  </p>
                  <p className="mt-2.5 max-w-[56ch] text-sm leading-[1.68] text-[#1A1A1A]/75 sm:text-base">
                    {activeIndustry.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#1A1A1A]/75">
                    {activeIndustry.playbooks.map((play, idx) => (
                      <span key={play} className="inline-flex items-center gap-3">
                        <span>{play}</span>
                        {idx < activeIndustry.playbooks.length - 1 && (
                          <span aria-hidden="true" className="text-[#E8500A]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectIndustryForBrief(activeIndustry.name)}
                    className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#1A1A1A] px-5 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#E8500A] cursor-pointer sm:text-sm"
                  >
                    <span>Build a {activeIndustry.name} Growth Plan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Large Photography Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-[420px] overflow-hidden rounded-sm border border-[#1A1A1A]/12 bg-[#1A1A1A] sm:h-[520px] lg:h-full lg:min-h-[580px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  <ResilientImage
                    src={activeIndustry.image.src}
                    alt={activeIndustry.image.alt}
                    fallbackLabel={activeIndustry.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1A1A]/85 via-[#1A1A1A]/35 to-transparent p-6 sm:p-8">
                    <p className="text-xs font-semibold text-[#E8500A] tabular-nums">
                      {activeIndustry.number} / 06
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {activeIndustry.name}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Visual Contact Strip for Quick Exploration Across All 6 Categories */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map((industry, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${industry.id}-thumb`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-sm border text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#E8500A] ring-1 ring-[#E8500A]'
                    : 'border-[#1A1A1A]/12 opacity-80 hover:opacity-100 hover:border-[#1A1A1A]/40'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAEA]">
                  <ResilientImage
                    src={industry.image.src}
                    alt={industry.name}
                    fallbackLabel={industry.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-white px-3 py-2.5">
                  <p className="truncate font-display text-xs font-bold text-[#1A1A1A]">
                    {industry.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
