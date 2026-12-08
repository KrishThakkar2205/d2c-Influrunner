import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CtaBannerSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function CtaBannerSection({ onNavigate }: CtaBannerSectionProps) {
  return (
    <section className="bg-[#E8500A] py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-white/85 sm:text-sm">
              Ready When You Are
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-white text-balance sm:text-5xl lg:text-[4rem]">
              Your Next Growth Chapter Starts Here.
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-[1.65] text-white/90 sm:text-lg">
              Whether you&apos;re launching a new brand or scaling an existing
              one, let&apos;s build something people remember.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#1A1A1A] px-8 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-[#1A1A1A] cursor-pointer whitespace-nowrap shrink-0 sm:text-base"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
