import { ArrowRight, BookOpen, Briefcase, CheckCircle2, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OFFICIAL_ASSETS } from '../assets/assetPaths';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../i18n/LanguageContext';

interface PillarsShowcaseProps {
  detailed?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function PillarsShowcase({
  detailed = false,
  eyebrow,
  title,
  subtitle,
}: PillarsShowcaseProps) {
  const { t } = useLanguage();
  const [education, livelihood, community] = t.home.pillars.items;

  return (
    <section className={detailed ? 'py-14 sm:py-18 lg:py-22 bg-[#F4F1E9]' : 'py-16 sm:py-20 lg:py-24 bg-[#F4F1E9]'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14">
          <SectionHeading
            eyebrow={eyebrow ?? t.home.pillars.eyebrow}
            title={title ?? t.home.pillars.title}
            subtitle={subtitle ?? t.home.pillars.subtitle}
          />
          {!detailed && (
            <Link
              to="/our-work#pillars"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#586BB0] hover:text-[#435494] shrink-0"
            >
              <span>{t.home.pillars.viewAllCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <div className="space-y-10 sm:space-y-14">
          {/* PILLAR 01 — Learning-Inspired Editorial Magazine Composition */}
          <Reveal>
            <article
              id="education"
              className="scroll-mt-24 bg-[#FAF8F3] border border-[#DDD7CB] border-l-4 border-l-[#586BB0] rounded-lg p-6 sm:p-9 lg:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded bg-[#586BB0] text-white text-xs font-extrabold tabular-nums tracking-widest">
                      {education.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#586BB0]">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.work.keyAreasLabel}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#243A35] leading-tight">
                    {education.title}
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#465853] leading-relaxed">
                    {detailed ? education.lead : education.shortDesc}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {education.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm font-medium text-[#243A35]">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#586BB0] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {detailed ? (
                    <p className="pt-2 text-sm font-semibold text-[#586BB0] border-t border-[#DDD7CB]">
                      {education.outcomeFocus}
                    </p>
                  ) : (
                    <div className="pt-2">
                      <Link
                        to="/our-work#education"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#586BB0] hover:text-[#435494]"
                      >
                        <span>{t.common.exploreMore}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <figure className="relative">
                    <div
                      className="hidden sm:block absolute -top-3 -right-3 w-28 h-28 border-t-4 border-r-4 border-[#586BB0] rounded-tr-lg pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="overflow-hidden rounded-md border border-[#DDD7CB] bg-[#EAECE6]">
                      <img
                        src={OFFICIAL_ASSETS.pillars.education.src}
                        alt={education.title}
                        width={OFFICIAL_ASSETS.pillars.education.width}
                        height={OFFICIAL_ASSETS.pillars.education.height}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[11.5px] text-[#465853]">
                      {education.imageCaption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PILLAR 02 — Deep Green Layered Economic Empowerment Composition */}
          <Reveal delay={0.04}>
            <article
              id="livelihood"
              className="scroll-mt-24 bg-[#243A35] text-[#F4F1E9] rounded-lg p-6 sm:p-9 lg:p-12 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <figure className="relative">
                    <div
                      className="hidden sm:block absolute -bottom-3 -left-3 inset-y-4 right-4 rounded-md border border-[#CE272C]/70 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="relative overflow-hidden rounded-md border border-white/15 bg-[#1B2D29]">
                      <img
                        src={OFFICIAL_ASSETS.pillars.livelihood.src}
                        alt={livelihood.title}
                        width={OFFICIAL_ASSETS.pillars.livelihood.width}
                        height={OFFICIAL_ASSETS.pillars.livelihood.height}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[11.5px] text-[#BFCAC5]">
                      {livelihood.imageCaption}
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded bg-[#F4F1E9] text-[#243A35] text-xs font-extrabold tabular-nums tracking-widest">
                        {livelihood.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#B8C4EE]">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.work.keyAreasLabel}</span>
                      </span>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CE272C]" aria-hidden="true" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#F4F1E9] leading-tight">
                    {livelihood.title}
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#D6DDD9] leading-relaxed">
                    {detailed ? livelihood.lead : livelihood.shortDesc}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {livelihood.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 px-3.5 py-2.5 rounded bg-white/6 border border-white/10 text-sm text-[#F4F1E9]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CE272C] mt-2 shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {detailed ? (
                    <p className="pt-2 text-sm font-semibold text-[#B8C4EE] border-t border-white/15">
                      {livelihood.outcomeFocus}
                    </p>
                  ) : (
                    <div className="pt-2">
                      <Link
                        to="/our-work#livelihood"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#B8C4EE] hover:text-white"
                      >
                        <span>{t.common.exploreMore}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Reveal>

          {/* PILLAR 03 — Community & Nature Panoramic Split Composition */}
          <Reveal delay={0.04}>
            <article
              id="community"
              className="scroll-mt-24 rounded-lg bg-[#EAECE6] border border-[#D4D8CE] overflow-hidden"
            >
              {/* Full-width landscape visual header */}
              <div className="relative">
                <img
                  src={OFFICIAL_ASSETS.pillars.community.src}
                  alt={community.title}
                  width={OFFICIAL_ASSETS.pillars.community.width}
                  height={OFFICIAL_ASSETS.pillars.community.height}
                  loading="lazy"
                  className="w-full aspect-[16/10] sm:aspect-[16/7] object-cover block"
                />
                <div className="bg-[#243A35] text-[#F4F1E9] px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em]">
                    <Compass className="w-4 h-4 text-[#B8C4EE]" aria-hidden="true" />
                    <span>
                      {community.number} · {community.title}
                    </span>
                  </div>
                  <span className="text-[11.5px] text-[#D6DDD9]">{community.imageCaption}</span>
                </div>
              </div>

              {/* Editorial Two-Column Ledger Below */}
              <div className="p-6 sm:p-9 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#243A35] leading-tight">
                    {community.title}
                  </h3>
                  <p className="text-base sm:text-[17px] text-[#465853] leading-relaxed">
                    {detailed ? community.lead : community.shortDesc}
                  </p>
                  {detailed ? (
                    <p className="pt-2 text-sm font-semibold text-[#243A35] border-t border-[#D4D8CE]">
                      {community.outcomeFocus}
                    </p>
                  ) : (
                    <div className="pt-2">
                      <Link
                        to="/our-work#community"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#586BB0] hover:text-[#435494]"
                      >
                        <span>{t.common.exploreMore}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {community.points.map((point, idx) => (
                    <div
                      key={point}
                      className="flex items-start gap-3 p-4 rounded-md bg-white border border-[#D4D8CE]"
                    >
                      <span className="text-xs font-extrabold tabular-nums text-[#586BB0] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#243A35] leading-snug">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
