import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceCategory } from '../data/influrunnerData';

interface ServicesSectionProps {
  onSelectServiceForBrief: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities (9)' },
  { id: 'acquisition', label: 'Acquisition & Paid' },
  { id: 'brand-creative', label: 'Brand & Creative' },
  { id: 'storefront-retention', label: 'Storefront & Retention' },
];

export function ServicesSection({
  onSelectServiceForBrief,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1A1A1A]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E8500A] sm:text-sm">
              Our Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] text-balance sm:text-4xl lg:text-[3.1rem]">
              Everything Your Brand Needs To Get Noticed. And Get Growing.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#F6F3EE] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 sm:text-sm ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Capabilities Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {visibleServices.map((service, index) => {
            const allLayoutSpans = [
              'md:col-span-6 lg:col-span-7',
              'md:col-span-6 lg:col-span-5',
              'md:col-span-6 lg:col-span-5',
              'md:col-span-6 lg:col-span-7',
              'md:col-span-3 lg:col-span-4',
              'md:col-span-3 lg:col-span-4',
              'md:col-span-6 lg:col-span-4',
              'md:col-span-3 lg:col-span-6',
              'md:col-span-3 lg:col-span-6',
            ];
            const spanClass =
              activeCategory === 'all'
                ? (allLayoutSpans[index] ?? 'md:col-span-3 lg:col-span-4')
                : 'md:col-span-6 lg:col-span-4';

            const isHighlightedSurface =
              activeCategory === 'all' && index === 0;

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-sm border p-7 transition-colors duration-200 sm:p-8 ${spanClass} ${
                  isHighlightedSurface
                    ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F6F3EE]'
                    : 'border-[#1A1A1A]/12 bg-[#F6F3EE]/55 text-[#1A1A1A] hover:border-[#E8500A]/60 hover:bg-[#F6F3EE]'
                }`}
              >
                <div>
                  {/* Quiet Unboxed Editorial Metadata */}
                  <div className="flex items-center justify-between gap-4 text-xs font-semibold">
                    <div className="flex items-center gap-2">
                      <span
                        className={`tabular-nums ${
                          isHighlightedSurface
                            ? 'text-[#E8500A]'
                            : 'text-[#E8500A]'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <span
                        aria-hidden="true"
                        className={
                          isHighlightedSurface ? 'text-white/30' : 'text-[#1A1A1A]/25'
                        }
                      >
                        /
                      </span>
                      <span
                        className={
                          isHighlightedSurface ? 'text-white/70' : 'text-[#1A1A1A]/60'
                        }
                      >
                        {service.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <h3
                    className={`mt-5 font-display text-2xl font-bold leading-tight tracking-[-0.025em] ${
                      isHighlightedSurface ? 'text-white' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm font-medium leading-relaxed sm:text-base ${
                      isHighlightedSurface ? 'text-white/90' : 'text-[#1A1A1A]/90'
                    }`}
                  >
                    {service.summary}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-[1.65] ${
                      isHighlightedSurface ? 'text-white/65' : 'text-[#1A1A1A]/65'
                    }`}
                  >
                    {service.focus}
                  </p>
                </div>

                <div
                  className={`mt-8 border-t pt-5 ${
                    isHighlightedSurface ? 'border-white/12' : 'border-[#1A1A1A]/10'
                  }`}
                >
                  <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                    {service.deliverables.map((deliverable, dIdx) => (
                      <li
                        key={deliverable}
                        className={`inline-flex items-center gap-3 ${
                          isHighlightedSurface
                            ? 'text-white/75'
                            : 'text-[#1A1A1A]/75'
                        }`}
                      >
                        <span>{deliverable}</span>
                        {dIdx < service.deliverables.length - 1 && (
                          <span
                            aria-hidden="true"
                            className={
                              isHighlightedSurface ? 'text-[#E8500A]' : 'text-[#1A1A1A]/30'
                            }
                          >
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBrief(service.title)}
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isHighlightedSurface
                        ? 'text-[#E8500A] hover:text-white'
                        : 'text-[#1A1A1A] hover:text-[#E8500A]'
                    }`}
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
