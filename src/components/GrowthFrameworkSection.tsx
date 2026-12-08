import { useState } from 'react';
import { motion } from 'motion/react';
import { GROWTH_FRAMEWORK } from '../data/influrunnerData';

export function GrowthFrameworkSection() {
  const [focusedStage, setFocusedStage] = useState<number>(0);

  return (
    <section
      id="framework"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-32 border-t border-[#1A1A1A]/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
              Our Growth Framework
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] text-balance sm:text-4xl lg:text-[3.1rem]">
              Attention Is Good. Growth Is Better.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block max-w-[44ch] text-left text-sm leading-[1.68] text-[#1A1A1A]/70 sm:text-base lg:text-right">
              A repeatable four-stage operating system that aligns brand taste,
              campaign velocity, and storefront conversion from day one.
            </p>
          </div>
        </div>

        {/* Progressive Architectural Track Indicator */}
        <div className="mt-12 hidden lg:block">
          <div className="relative h-[2px] w-full bg-[#EAEAEA]">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#E8500A]"
              initial={false}
              animate={{ width: `${((focusedStage + 1) / GROWTH_FRAMEWORK.length) * 100}%` }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Four-Stage Interactive Architecture */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
          {GROWTH_FRAMEWORK.map((stage, index) => {
            const isFocused = focusedStage === index;
            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setFocusedStage(index)}
                onFocus={() => setFocusedStage(index)}
                onClick={() => setFocusedStage(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedStage(index);
                  }
                }}
                className={`flex flex-col justify-between rounded-sm border p-7 transition-colors duration-200 cursor-pointer ${
                  isFocused
                    ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F6F3EE]'
                    : 'border-[#1A1A1A]/12 bg-[#F6F3EE]/60 text-[#1A1A1A] hover:border-[#1A1A1A]/35'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span
                      className={`font-display text-5xl font-extrabold leading-none tracking-[-0.04em] tabular-nums transition-colors ${
                        isFocused ? 'text-[#E8500A]' : 'text-[#1A1A1A]/20'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isFocused ? 'text-white/50' : 'text-[#1A1A1A]/40'
                      }`}
                    >
                      Stage {index + 1} of 4
                    </span>
                  </div>

                  <h3
                    className={`mt-7 font-display text-2xl font-bold tracking-[-0.02em] ${
                      isFocused ? 'text-white' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p
                    className={`mt-2 text-sm font-semibold ${
                      isFocused ? 'text-[#E8500A]' : 'text-[#1A1A1A]/85'
                    }`}
                  >
                    {stage.tagline}
                  </p>

                  <p
                    className={`mt-3.5 text-sm leading-[1.68] ${
                      isFocused ? 'text-white/75' : 'text-[#1A1A1A]/70'
                    }`}
                  >
                    {stage.description}
                  </p>
                </div>

                <div
                  className={`mt-8 border-t pt-5 ${
                    isFocused ? 'border-white/12' : 'border-[#1A1A1A]/10'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      isFocused ? 'text-white/45' : 'text-[#1A1A1A]/45'
                    }`}
                  >
                    Key outputs
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs font-medium">
                    {stage.outputs.map((output) => (
                      <li
                        key={output}
                        className={isFocused ? 'text-white/85' : 'text-[#1A1A1A]/80'}
                      >
                        {output}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
