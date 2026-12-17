import { ArrowRight, BookOpenText, CheckCircle2, FileText, FlaskConical, Info } from 'lucide-react';
import { LinkButton } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../i18n/LanguageContext';
import { ApproachInteractive } from '../sections/ApproachInteractive';
import { PillarsShowcase } from '../sections/PillarsShowcase';

export function OurWorkPage() {
  const { t } = useLanguage();
  usePageTitle(t.meta.pageTitles.work);

  const { nok, nol } = t.work;

  return (
    <>
      <PageHeader
        eyebrow={t.work.header.eyebrow}
        title={t.work.header.title}
        lead={t.work.header.lead}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#465853] mr-1">
            {t.work.jumpLabel}
          </span>
          <a
            href="#pillars"
            className="px-3 py-1.5 rounded-md bg-white border border-[#DDD7CB] text-xs sm:text-sm font-semibold text-[#243A35] hover:border-[#586BB0] hover:text-[#586BB0] transition-colors"
          >
            {t.work.pillarsEyebrow}
          </a>
          <a
            href="#approach"
            className="px-3 py-1.5 rounded-md bg-white border border-[#DDD7CB] text-xs sm:text-sm font-semibold text-[#243A35] hover:border-[#586BB0] hover:text-[#586BB0] transition-colors"
          >
            {t.work.approachSection.eyebrow}
          </a>
          <a
            href="#initiatives"
            className="px-3 py-1.5 rounded-md bg-white border border-[#DDD7CB] text-xs sm:text-sm font-semibold text-[#243A35] hover:border-[#586BB0] hover:text-[#586BB0] transition-colors"
          >
            {t.work.initiativesEyebrow}
          </a>
        </div>
      </PageHeader>

      {/* 1. Three Strategic Pillars in Detail */}
      <div id="pillars" className="scroll-mt-20">
        <PillarsShowcase
          detailed
          eyebrow={t.work.pillarsEyebrow}
          title={t.work.pillarsTitle}
          subtitle={t.work.pillarsSubtitle}
        />
      </div>

      {/* 2. Six-Step Approach */}
      <div id="approach" className="scroll-mt-20">
        <ApproachInteractive
          eyebrow={t.work.approachSection.eyebrow}
          title={t.work.approachSection.title}
          subtitle={t.work.approachSection.subtitle}
          steps={t.work.approachSection.steps}
        />

        <section className="py-12 sm:py-16 bg-[#F4F1E9] border-b border-[#DDD7CB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {t.work.approachSection.steps.map((step, i) => (
                <Reveal key={step.number} delay={i * 0.04}>
                  <div className="h-full rounded-lg bg-white border border-[#DDD7CB] p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-2xl font-extrabold tabular-nums text-[#586BB0]">
                        {step.number}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#CE272C]">
                        {step.practiceNote}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#243A35]">{step.title}</h3>
                    <p className="text-sm text-[#465853] leading-relaxed">{step.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 3. Initiatives: Namma Oor Kathai (Existing) & Namma Oor Lab (Proposed) */}
      <section id="initiatives" className="scroll-mt-20 py-14 sm:py-18 lg:py-22 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeading
              eyebrow={t.work.initiativesEyebrow}
              title={t.work.initiativesTitle}
              subtitle={t.work.initiativesLead}
            />
          </Reveal>

          {/* Status Legend */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-md bg-white border border-[#DDD7CB]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#CE272C] mt-1.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#243A35]">{t.work.statusLegend.existingLabel}</p>
                <p className="text-xs sm:text-[13px] text-[#465853]">{t.work.statusLegend.existingDesc}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-md bg-[#EEF0F7]/70 border border-dashed border-[#586BB0]/45">
              <FlaskConical className="w-4 h-4 text-[#586BB0] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#586BB0]">{t.work.statusLegend.proposedLabel}</p>
                <p className="text-xs sm:text-[13px] text-[#465853]">{t.work.statusLegend.proposedDesc}</p>
              </div>
            </div>
          </div>

          {/* Namma Oor Kathai — Existing */}
          <Reveal>
            <article
              id="nok"
              className="scroll-mt-24 rounded-lg bg-white border border-[#DDD7CB] border-t-4 border-t-[#243A35] p-6 sm:p-10 lg:p-12 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#243A35] text-[#F4F1E9] text-xs font-bold uppercase tracking-[0.1em]">
                      <span className="w-2 h-2 rounded-full bg-[#CE272C]" aria-hidden="true" />
                      <span>{nok.badge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-[#586BB0]">
                      <BookOpenText className="w-4 h-4" aria-hidden="true" />
                      <span>{nok.code}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#243A35]">{nok.title}</h3>
                  <p className="text-base sm:text-lg font-semibold text-[#586BB0]">{nok.subtitle}</p>
                  <p className="text-base text-[#465853] leading-relaxed">{nok.description}</p>

                  <div className="pt-2 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#243A35]">
                      {nok.focusPointsTitle}
                    </h4>
                    <ul className="space-y-2.5">
                      {nok.focusPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#243A35]">
                          <CheckCircle2 className="w-4 h-4 mt-1 text-[#586BB0] shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="rounded-lg bg-[#FAF8F3] border border-[#DDD7CB] p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#586BB0]">
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span>{nok.archiveTitle}</span>
                    </div>
                    <p className="text-sm text-[#465853] leading-relaxed">{nok.archivePlaceholder}</p>
                  </div>

                  <div className="rounded-lg bg-[#243A35] text-[#F4F1E9] p-6 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#B8C4EE]">
                      {t.meta.identityPhrase}
                    </p>
                    <p className="text-sm text-[#E6E9E1] leading-relaxed">{t.about.guidingBelief.quote}</p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Namma Oor Lab — Proposed Concept & Planning Stage Only */}
          <Reveal>
            <article
              id="nol"
              className="scroll-mt-24 rounded-lg bg-[#EEF0F7]/75 border-2 border-dashed border-[#586BB0]/45 p-6 sm:p-10 lg:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#586BB0]/40 text-[#586BB0] text-xs font-bold uppercase tracking-[0.08em]">
                      <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{nol.badge}</span>
                    </span>
                    <span className="text-xs font-mono font-bold tracking-widest text-[#586BB0]">
                      {nol.code}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#243A35]">{nol.title}</h3>
                  <p className="text-base sm:text-lg font-semibold text-[#586BB0]">{nol.subtitle}</p>
                  <p className="text-base text-[#465853] leading-relaxed">{nol.description}</p>

                  <div className="pt-2 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#243A35]">
                      {nol.envisionedTitle}
                    </h4>
                    <ul className="space-y-2.5">
                      {nol.envisionedPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#243A35]">
                          <span className="w-2 h-2 rounded-full bg-[#586BB0] mt-2 shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-lg bg-white border border-[#586BB0]/35 p-6 sm:p-7 space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#CE272C]">
                      <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{nol.statusNoticeTitle}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] font-medium text-[#243A35] leading-relaxed">
                      {nol.statusNoticeBody}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Transparency Commitment */}
      <section className="py-14 sm:py-18 bg-[#F4F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-lg bg-[#243A35] text-[#F4F1E9] p-7 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <SectionHeading
                eyebrow={t.work.transparency.eyebrow}
                title={t.work.transparency.title}
                subtitle={t.work.transparency.body}
                theme="dark"
              />
            </div>
            <LinkButton to="/get-involved" variant="light" size="lg" className="shrink-0 self-start md:self-center">
              <span>{t.work.transparency.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
