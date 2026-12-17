import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import type { ApproachStep } from '../i18n/types';

interface ApproachInteractiveProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  interactiveHint?: string;
  steps: ApproachStep[];
}

export function ApproachInteractive({
  eyebrow,
  title,
  subtitle,
  interactiveHint,
  steps,
}: ApproachInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  const handlePrev = () => setActiveIndex((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
  const handleNext = () => setActiveIndex((prev) => (prev < steps.length - 1 ? prev + 1 : 0));

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F3] border-y border-[#DDD7CB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
          {interactiveHint && (
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#586BB0] shrink-0">
              {interactiveHint}
            </p>
          )}
        </Reveal>

        {/* Interactive 6-Step Selector Bar */}
        <div
          role="tablist"
          aria-label={title}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
        >
          {steps.map((step, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`approach-panel-${step.number}`}
                id={`approach-tab-${step.number}`}
                onClick={() => setActiveIndex(idx)}
                className={[
                  'relative text-left p-3.5 sm:p-4 rounded-md border transition-all cursor-pointer min-h-[86px] flex flex-col justify-between',
                  isSelected
                    ? 'bg-[#243A35] text-[#F4F1E9] border-[#243A35] shadow-sm'
                    : 'bg-white text-[#243A35] border-[#DDD7CB] hover:border-[#586BB0]/60 hover:bg-[#EEF0F7]/40',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={[
                      'text-xs font-bold tabular-nums tracking-wider',
                      isSelected ? 'text-[#B8C4EE]' : 'text-[#586BB0]',
                    ].join(' ')}
                  >
                    {step.number}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="approach-active-dot"
                      className="w-2 h-2 rounded-full bg-[#CE272C]"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    />
                  )}
                </div>
                <span className="mt-2 text-sm sm:text-[15px] font-bold leading-snug">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Stage */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.number}
              role="tabpanel"
              id={`approach-panel-${activeStep.number}`}
              aria-labelledby={`approach-tab-${activeStep.number}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-lg bg-white border border-[#DDD7CB] p-6 sm:p-8 lg:p-10 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-start gap-4 border-b lg:border-b-0 lg:border-r border-[#DDD7CB] pb-4 lg:pb-0 lg:pr-6">
                  <span className="text-4xl sm:text-5xl font-extrabold tabular-nums text-[#586BB0]/25 leading-none">
                    {activeStep.number}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#243A35]">
                      {activeStep.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#CE272C]">
                      {activeStep.practiceNote}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-2.5">
                  <p className="text-lg sm:text-xl font-semibold text-[#243A35] leading-snug">
                    {activeStep.summary}
                  </p>
                  <p className="text-sm sm:text-base text-[#465853] leading-relaxed">
                    {activeStep.detail}
                  </p>
                </div>

                <div className="lg:col-span-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous step"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DDD7CB] text-[#243A35] hover:bg-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next step"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DDD7CB] text-[#243A35] hover:bg-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
