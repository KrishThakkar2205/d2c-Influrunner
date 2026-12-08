import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CHALLENGES } from '../data/influrunnerData';

interface ChallengesSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function ChallengesSection({ onNavigate }: ChallengesSectionProps) {
  const [activeId, setActiveId] = useState<string>(BRAND_CHALLENGES[0].id);

  return (
    <section
      id="challenges"
      className="bg-[#1A1A1A] py-20 text-[#F6F3EE] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Manifesto Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
                The D2C Reality
              </p>

              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[3.1rem]">
                Having a Great Product Is Only Half The Job.
              </h2>

              <p className="mt-6 max-w-[44ch] text-base leading-[1.7] text-[#F6F3EE]/75">
                Founders pour everything into formulation, sourcing, and craft—only
                to hit a wall when it comes to earning attention online. Most D2C
                brands don&apos;t have a product problem. They have a clarity,
                creative, and conversion problem.
              </p>

              <div className="mt-10 border-t border-white/12 pt-6">
                <p className="text-sm text-[#F6F3EE]/65">
                  Recognize two or more of these in your current growth stage?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#E8500A] transition-colors hover:text-white cursor-pointer"
                >
                  <span>Let&apos;s diagnose your brand funnel</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive Editorial Diagnostic Ledger */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {BRAND_CHALLENGES.map((item) => {
                const isOpen = activeId === item.id;
                return (
                  <div key={item.id} className="group">
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors duration-150 cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span
                          className={`font-display text-sm font-semibold tabular-nums transition-colors ${
                            isOpen ? 'text-[#E8500A]' : 'text-white/40 group-hover:text-white/75'
                          }`}
                        >
                          {item.number}.
                        </span>
                        <h3
                          className={`font-display text-xl font-bold leading-snug tracking-[-0.02em] transition-colors sm:text-2xl ${
                            isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'
                          }`}
                        >
                          {item.statement}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          isOpen
                            ? 'border-[#E8500A] bg-[#E8500A] text-white'
                            : 'border-white/15 text-white/60 group-hover:border-white/40 group-hover:text-white'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-6 pb-8 pl-0 sm:grid-cols-2 sm:pl-12">
                            <div>
                              <p className="text-xs font-semibold text-white/45">
                                What usually happens
                              </p>
                              <p className="mt-2 text-sm leading-[1.65] text-[#F6F3EE]/80">
                                {item.symptom}
                              </p>
                            </div>
                            <div className="border-t border-white/10 pt-4 sm:border-t-0 sm:border-l sm:border-white/10 sm:pl-6 sm:pt-0">
                              <p className="text-xs font-semibold text-[#E8500A]">
                                How InfluRunner fixes it
                              </p>
                              <p className="mt-2 text-sm leading-[1.65] text-white">
                                {item.shift}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
