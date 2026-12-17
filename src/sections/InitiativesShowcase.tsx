import { ArrowRight, BookOpenText, FlaskConical, Info } from 'lucide-react';
import { LinkButton } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../i18n/LanguageContext';

export function InitiativesShowcase() {
  const { t } = useLanguage();
  const { nok, nol } = t.home.initiatives;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F4F1E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow={t.home.initiatives.eyebrow}
            title={t.home.initiatives.title}
            subtitle={t.home.initiatives.subtitle}
          />
          <LinkButton to="/our-work" variant="secondary" size="md" className="self-start md:self-auto shrink-0">
            <span>{t.home.initiatives.viewWorkCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </LinkButton>
        </Reveal>

        {/* Contrasting layouts: Active Initiative vs Proposed Concept Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Existing Initiative: Namma Oor Kathai */}
          <Reveal className="lg:col-span-7 flex">
            <article className="relative flex flex-col justify-between w-full rounded-lg bg-[#FAF8F3] border border-[#DDD7CB] border-t-4 border-t-[#243A35] p-6 sm:p-8 lg:p-10 shadow-xs">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#243A35] text-[#F4F1E9] text-xs font-bold uppercase tracking-[0.1em]">
                    <span className="w-2 h-2 rounded-full bg-[#CE272C]" aria-hidden="true" />
                    <span>{nok.badge}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-[#586BB0]">
                    <BookOpenText className="w-4 h-4" aria-hidden="true" />
                    <span>{nok.code}</span>
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-[#243A35]">
                  {nok.title}
                </h3>

                <p className="mt-4 text-base sm:text-[17px] text-[#465853] leading-relaxed">
                  {nok.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#DDD7CB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm font-semibold text-[#243A35]">{nok.highlight}</p>
                <LinkButton to="/our-work#nok" variant="ghost" size="sm" className="self-start sm:self-auto">
                  <span>{t.common.exploreMore}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </article>
          </Reveal>

          {/* Proposed Initiative: Namma Oor Lab (Concept & Planning Stage Only) */}
          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <article className="relative flex flex-col justify-between w-full rounded-lg bg-[#EEF0F7]/75 border-2 border-dashed border-[#586BB0]/45 p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#586BB0]/35 text-[#586BB0] text-xs font-bold uppercase tracking-[0.08em]">
                    <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{nol.badge}</span>
                  </span>
                  <span className="text-xs font-mono font-bold tracking-widest text-[#586BB0]">
                    {nol.code}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#243A35]">
                  {nol.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#465853] leading-relaxed">
                  {nol.description}
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-white/90 border border-[#586BB0]/25 text-xs sm:text-[13px] text-[#243A35] leading-relaxed">
                  <Info className="w-4 h-4 mt-0.5 text-[#586BB0] shrink-0" aria-hidden="true" />
                  <span className="font-medium">{nol.disclaimer}</span>
                </div>

                <LinkButton to="/our-work#nol" variant="ghost" size="sm" className="px-0 hover:bg-transparent">
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
