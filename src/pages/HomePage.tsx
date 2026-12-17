import { ArrowRight, CheckCircle2, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LinkButton } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../i18n/LanguageContext';
import { ApproachInteractive } from '../sections/ApproachInteractive';
import { ContactSection } from '../sections/ContactSection';
import { HeroSection } from '../sections/HeroSection';
import { InitiativesShowcase } from '../sections/InitiativesShowcase';
import { PillarsShowcase } from '../sections/PillarsShowcase';

export function HomePage() {
  const { t } = useLanguage();
  usePageTitle(t.meta.pageTitles.home);

  return (
    <>
      <HeroSection />

      {/* C. Foundation Introduction — Concise & Community-Centred */}
      <section className="py-14 sm:py-18 lg:py-22 bg-[#FAF8F3] border-b border-[#DDD7CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow={t.home.intro.eyebrow}
                title={t.home.intro.title}
                accentColor="red"
              />
              <div className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#EEF0F7] border border-[#586BB0]/25 text-xs font-semibold text-[#586BB0]">
                {t.home.intro.legalBadge}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-[#243A35] leading-relaxed font-medium">
                {t.home.intro.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.home.intro.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#F4F1E9] border border-[#DDD7CB] text-sm font-semibold text-[#243A35]"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#586BB0] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#586BB0] hover:text-[#435494] transition-colors"
                >
                  <span>{t.home.intro.aboutLink}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* D. Three Strategic Pillars — Three Distinct Visual Compositions */}
      <PillarsShowcase />

      {/* E. Our Approach — Six-Step Interactive Sequence */}
      <ApproachInteractive
        eyebrow={t.home.approach.eyebrow}
        title={t.home.approach.title}
        subtitle={t.home.approach.subtitle}
        interactiveHint={t.home.approach.interactiveHint}
        steps={t.home.approach.steps}
      />

      {/* F. Initiative Highlights — NOK (Existing) & NOL (Proposed) */}
      <InitiativesShowcase />

      {/* G. Collaboration Invitation */}
      <section className="py-16 sm:py-20 bg-[#243A35] text-[#F4F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-lg bg-[#1B2D29] border border-white/10 p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#B8C4EE]">
                  <Handshake className="w-4 h-4 text-[#CE272C]" aria-hidden="true" />
                  <span>{t.home.collaboration.eyebrow}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-tight text-[#F4F1E9]">
                  {t.home.collaboration.title}
                </h2>

                <p className="text-base sm:text-lg text-[#D6DDD9] leading-relaxed">
                  {t.home.collaboration.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {t.home.collaboration.audiences.map((aud) => (
                    <span
                      key={aud}
                      className="px-3 py-1.5 rounded-md bg-white/8 border border-white/15 text-xs sm:text-[13px] font-medium text-[#E6E9E1]"
                    >
                      {aud}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5">
                <LinkButton to="/get-involved" variant="light" size="lg" className="w-full sm:w-auto lg:min-w-[240px]">
                  <span>{t.home.collaboration.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton
                  to="/our-work"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto lg:min-w-[240px] border-white/30 text-[#F4F1E9] hover:border-white hover:bg-white/10"
                >
                  <span>{t.home.collaboration.secondaryCta}</span>
                </LinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H. Contact & Enquiry Section (Embedded Before Footer) */}
      <ContactSection />
    </>
  );
}
