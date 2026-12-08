import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MEDIA_ASSETS } from '../data/influrunnerData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const MARQUEE_ITEMS = [
  'Make Your Brand Impossible To Scroll Past',
  'Performance Marketing',
  'Creative Strategy & Production',
  'Influencer & UGC Systems',
  'Brand Positioning',
  'E-Commerce Storefronts',
  'Retention & WhatsApp Flows',
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-[#F6F3EE]">
      <div className="mx-auto max-w-[1380px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Typographic Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet unboxed editorial kicker */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide text-[#1A1A1A]/70 sm:text-sm"
              >
                <span className="text-[#E8500A]">D2C Brand Marketing Studio</span>
                <span aria-hidden="true">·</span>
                <span>Ahmedabad, Gujarat &amp; Pan-India</span>
              </motion.div>

              {/* Oversized Expressive Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#1A1A1A] text-balance sm:text-[3.75rem] lg:text-[4.5rem] xl:text-[5.25rem]"
              >
                Good Products Deserve{' '}
                <span className="text-[#E8500A]">Better Marketing.</span>
              </motion.h1>

              {/* Supporting Proposition */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-[56ch] text-base leading-[1.68] text-[#1A1A1A]/80 sm:text-lg"
              >
                We help ambitious consumer brands build attention, create demand
                and turn audiences into customers through creative strategy and
                performance-driven marketing.
              </motion.p>

              {/* Action Row: 1 Dominant Primary CTA + 1 Quiet Secondary Action */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#E8500A] px-7 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1A1A1A] cursor-pointer whitespace-nowrap shrink-0 sm:text-base"
                >
                  <span>Let&apos;s Grow Your Brand</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#1A1A1A]/20 bg-transparent px-6 py-4 text-sm font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white cursor-pointer whitespace-nowrap shrink-0 sm:text-base"
                >
                  <span>Explore What We Do</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            </div>

            {/* Bottom Editorial Signature Bar inside Left Column */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-12 border-t border-[#1A1A1A]/12 pt-6 lg:mt-16"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium text-[#1A1A1A]/55">
                    Our standard for every consumer brand we partner with
                  </p>
                  <p className="mt-1 font-display text-lg font-bold tracking-tight text-[#1A1A1A] sm:text-xl">
                    Make Your Brand Impossible To Scroll Past.
                  </p>
                </div>
                <div className="text-xs font-medium text-[#1A1A1A]/60 sm:text-right">
                  <span>d2c.influrunner.com</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Artistic Multi-Product Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between gap-4 lg:col-span-5"
          >
            {/* Primary Art-Directed D2C Still Life Frame */}
            <div className="relative overflow-hidden rounded-sm border border-[#1A1A1A]/10 bg-[#EAEAEA] aspect-[4/3] lg:flex-1 lg:aspect-auto min-h-[300px]">
              <ResilientImage
                src={MEDIA_ASSETS.heroComposition.src}
                alt={MEDIA_ASSETS.heroComposition.alt}
                fallbackLabel="D2C Product Composition"
                priority
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/30 to-transparent p-5">
                <p className="text-xs font-medium text-white/90">
                  Skincare · Packaged Food · Lifestyle · Eyewear &amp; Home
                </p>
              </div>
            </div>

            {/* Asymmetric Secondary Visual Strip */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-5 overflow-hidden rounded-sm border border-[#1A1A1A]/10 bg-[#EAEAEA] aspect-[4/3]">
                <ResilientImage
                  src={MEDIA_ASSETS.foodBeverage.src}
                  alt={MEDIA_ASSETS.foodBeverage.alt}
                  fallbackLabel="Packaged Food & Beverage"
                  priority
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="col-span-7 flex flex-col justify-between rounded-sm bg-[#1A1A1A] p-5 text-[#F6F3EE]">
                <p className="text-xs font-medium text-[#E8500A]">
                  Built exclusively for D2C
                </p>
                <p className="mt-3 font-display text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
                  Creative studio taste. Performance marketing accountability.
                </p>
                <p className="mt-3 text-xs text-white/65">
                  Fashion · Beauty · Food · Home · Wellness
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-label="InfluRunner core capabilities"
        className="border-y border-[#1A1A1A]/12 bg-[#FFFFFF] py-3.5 overflow-hidden"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-semibold tracking-wide text-[#1A1A1A]/80 sm:text-sm">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#E8500A]">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
