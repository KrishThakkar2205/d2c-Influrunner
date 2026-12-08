import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SHOWCASE_PROJECTS,
  type ShowcaseCategory,
  type ShowcaseProject,
} from '../data/influrunnerData';
import { ResilientImage } from './ResilientImage';

interface CreativeShowcaseSectionProps {
  onInquireFromConcept: (serviceOrContext: string) => void;
}

const SHOWCASE_FILTERS: { id: ShowcaseCategory; label: string }[] = [
  { id: 'all', label: 'All Directions' },
  { id: 'social', label: 'Social Media' },
  { id: 'product', label: 'Product Campaigns' },
  { id: 'influencer', label: 'Influencer' },
  { id: 'advertising', label: 'Advertising' },
  { id: 'storytelling', label: 'Brand Storytelling' },
];

export function CreativeShowcaseSection({
  onInquireFromConcept,
}: CreativeShowcaseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ShowcaseCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="bg-[#1A1A1A] py-20 text-[#F6F3EE] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header & Transparent Concept Disclosure */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide sm:text-sm">
              <span className="text-[#E8500A]">Creative Showcase</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-white/65">
                Spec Direction &amp; Sample Concepts
              </span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[3.1rem]">
              Marketing Should Look As Good As The Product.
            </h2>

            <p className="mt-4 max-w-[58ch] text-sm leading-[1.68] text-white/70 sm:text-base">
              Selected studio concept directions illustrating how we approach
              product photography, creator storytelling, ad creatives, and brand
              worlds for D2C brands. All pieces below are clearly labeled sample
              concept studies created by InfluRunner.
            </p>
          </div>

          {/* Interactive Discipline Filter */}
          <div
            role="tablist"
            aria-label="Filter creative showcase by format"
            className="flex flex-wrap items-center gap-1.5 rounded-sm bg-white/6 p-1.5"
          >
            {SHOWCASE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-sm px-3 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#E8500A] text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Portfolio Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project) => {
            const spanClass =
              activeFilter === 'all' ? project.gridSpanClass : 'lg:col-span-6';
            const aspectClass =
              activeFilter === 'all' ? project.aspectClass : 'aspect-[4/3]';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col overflow-hidden rounded-sm border border-white/12 bg-[#232323] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex h-full w-full flex-col text-left cursor-pointer"
                  aria-label={`Inspect ${project.title} concept direction`}
                >
                  <div className={`relative w-full overflow-hidden bg-[#141414] ${aspectClass}`}>
                    <ResilientImage
                      src={project.image.src}
                      alt={project.image.alt}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-transparent" />

                    {/* Top-right functional expand affordance */}
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#1A1A1A]/80 text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#E8500A]"
                    >
                      <Expand className="h-4 w-4" />
                    </span>

                    {/* Overlay Title & Clear Sample Concept Disclosure */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-white/80">
                        <span className="text-[#E8500A]">{project.conceptLabel}</span>
                        <span aria-hidden="true" className="text-white/40">
                          ·
                        </span>
                        <span>{project.categoryName}</span>
                        <span aria-hidden="true" className="text-white/40">
                          ·
                        </span>
                        <span>{project.sector}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 max-w-[54ch] text-xs leading-relaxed text-white/80 sm:text-sm">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Concept Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-sm border border-white/15 bg-[#1A1A1A] text-[#F6F3EE] lg:grid-cols-12 lg:overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close concept detail view"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#1A1A1A]/90 text-white border border-white/20 transition-colors hover:bg-[#E8500A] hover:border-[#E8500A] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="bg-[#111111] lg:col-span-7">
                <ResilientImage
                  src={selectedProject.image.src}
                  alt={selectedProject.image.alt}
                  fallbackLabel={selectedProject.title}
                  className="h-[300px] w-full object-cover sm:h-[400px] lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:overflow-y-auto">
                <div>
                  <p className="text-xs font-semibold text-[#E8500A]">
                    {selectedProject.conceptLabel}
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    {selectedProject.categoryName} · {selectedProject.sector}
                  </p>

                  <h3
                    id="lightbox-title"
                    className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-white"
                  >
                    {selectedProject.title}
                  </h3>

                  <div className="mt-6 space-y-5 border-t border-white/12 pt-5">
                    <div>
                      <p className="text-xs font-semibold text-white/45">
                        Strategic Objective
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.65] text-white/85">
                        {selectedProject.objective}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-white/45">
                        Creative Direction
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.65] text-white/85">
                        {selectedProject.creativeDirection}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-white/45">
                        Included Deliverables
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.65] text-white/80">
                        {selectedProject.deliverables.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/12 pt-5">
                  <p className="text-xs text-white/50">
                    Note: Spec creative study produced to demonstrate InfluRunner&apos;s
                    visual and strategic direction—not a historical client case study.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onInquireFromConcept(title);
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#E8500A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#1A1A1A] cursor-pointer"
                  >
                    <span>Build a Campaign Like This</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
