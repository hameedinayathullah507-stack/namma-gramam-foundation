import { AlertCircle, Building2, CheckCircle2, Quote, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();
  usePageTitle(t.meta.pageTitles.about);

  return (
    <>
      <PageHeader
        eyebrow={t.about.header.eyebrow}
        title={t.about.header.title}
        lead={t.about.header.lead}
      />

      {/* Organisation Overview */}
      <section className="py-14 sm:py-18 lg:py-22 bg-[#F4F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-8 space-y-5">
              <SectionHeading eyebrow={t.about.overview.eyebrow} title={t.about.overview.title} />
              <div className="space-y-4 pt-2 text-base sm:text-[17px] text-[#465853] leading-relaxed">
                {t.about.overview.paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'text-[#243A35] font-medium' : ''}>
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4">
              <aside className="rounded-lg bg-[#FAF8F3] border border-[#DDD7CB] p-6 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#586BB0]">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.about.overview.factsTitle}</span>
                </div>

                <dl className="space-y-4 divide-y divide-[#DDD7CB]">
                  <div className="pt-1">
                    <dt className="text-xs uppercase tracking-wider text-[#465853]">
                      {t.about.overview.entityLabel}
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[#243A35]">
                      {t.about.overview.entityValue}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs uppercase tracking-wider text-[#465853]">
                      {t.about.overview.establishedLabel}
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[#243A35]">
                      {t.about.overview.establishedValue}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs uppercase tracking-wider text-[#465853]">
                      {t.about.overview.scopeLabel}
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[#243A35]">
                      {t.about.overview.scopeValue}
                    </dd>
                  </div>
                </dl>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-14 sm:py-18 bg-[#FAF8F3] border-y border-[#DDD7CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <Reveal className="flex">
              <div className="w-full rounded-lg bg-white border border-[#DDD7CB] border-t-4 border-t-[#586BB0] p-7 sm:p-9 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#586BB0]">
                  {t.about.visionMission.visionEyebrow}
                </p>
                <h2 className="text-2xl font-bold text-[#243A35]">
                  {t.about.visionMission.visionTitle}
                </h2>
                <p className="text-base sm:text-[17px] text-[#465853] leading-relaxed">
                  {t.about.visionMission.visionText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex">
              <div className="w-full rounded-lg bg-[#243A35] text-[#F4F1E9] p-7 sm:p-9 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8C4EE]">
                  {t.about.visionMission.missionEyebrow}
                </p>
                <h2 className="text-2xl font-bold text-[#F4F1E9]">
                  {t.about.visionMission.missionTitle}
                </h2>
                <p className="text-base sm:text-[17px] text-[#D6DDD9] leading-relaxed">
                  {t.about.visionMission.missionText}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guiding Belief — Visual Typographic Emphasis */}
      <section className="py-16 sm:py-22 bg-[#EEF0F7] border-b border-[#D3D9EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-lg bg-white border border-[#D3D9EC] p-7 sm:p-11 lg:p-14 shadow-xs">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#CE272C] mb-5">
              <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.about.guidingBelief.eyebrow}</span>
            </div>

            <blockquote className="pl-5 sm:pl-7 border-l-4 border-[#CE272C] text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#243A35] leading-[1.4]">
              “{t.about.guidingBelief.quote}”
            </blockquote>

            <p className="mt-6 text-sm sm:text-base text-[#465853] leading-relaxed">
              {t.about.guidingBelief.context}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Organisation Identity & Legal Information */}
      <section className="py-16 sm:py-20 bg-[#F4F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-8 sm:mb-10">
            <SectionHeading
              eyebrow={t.about.legal.eyebrow}
              title={t.about.legal.title}
              subtitle={t.about.legal.subtitle}
            />
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-lg border border-[#DDD7CB] bg-white">
              <dl className="divide-y divide-[#DDD7CB]">
                {t.about.legal.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-5 sm:px-7 py-4 sm:py-5 items-start"
                  >
                    <dt className="md:col-span-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#465853]">
                      {row.label}
                    </dt>
                    <dd className="md:col-span-8 text-sm sm:text-base font-semibold text-[#243A35]">
                      <span>{row.value}</span>
                      {row.note && (
                        <p className="mt-1 text-xs sm:text-[13px] font-normal text-[#465853]">
                          {row.note}
                        </p>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Honest 12AB / 80G Awaiting Approval Notice */}
          <Reveal delay={0.08} className="mt-6">
            <div className="flex items-start gap-3.5 rounded-lg border border-[#586BB0]/35 bg-[#EEF0F7] p-5 sm:p-6">
              <AlertCircle className="w-5 h-5 mt-0.5 text-[#586BB0] shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-[#243A35]">
                  {t.about.legal.taxNoteTitle}
                </h3>
                <p className="text-sm text-[#465853] leading-relaxed">
                  {t.about.legal.taxNoteBody}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Board & Governance Section (Zero fabricated directors!) */}
      <section className="py-14 sm:py-18 bg-[#FAF8F3] border-t border-[#DDD7CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-6 space-y-4">
              <SectionHeading
                eyebrow={t.about.governance.eyebrow}
                title={t.about.governance.title}
                subtitle={t.about.governance.description}
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-lg border-2 border-dashed border-[#DDD7CB] bg-white p-6 sm:p-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F4F1E9] border border-[#DDD7CB] text-xs font-bold uppercase tracking-[0.1em] text-[#586BB0]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.about.governance.placeholderBadge}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#243A35]">
                  {t.about.governance.placeholderTitle}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#465853] leading-relaxed">
                  {t.about.governance.placeholderBody}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#243A35]">
                  <CheckCircle2 className="w-4 h-4 text-[#586BB0] shrink-0" aria-hidden="true" />
                  <span>{t.about.governance.standardsBadge}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
