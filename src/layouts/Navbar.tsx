import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/types';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Exactly four main navigation pages: Home, About NGF, Our Work, Get Involved
  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/our-work', label: t.nav.work },
    { to: '/get-involved', label: t.nav.getInvolved },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderLanguageSwitcher = (compact = false) => (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={[
        'inline-flex items-center rounded-md border border-[#DDD7CB] bg-[#FAF8F3] p-0.5',
        compact ? 'text-xs' : 'text-xs font-medium',
      ].join(' ')}
    >
      {(['en', 'ta'] as Language[]).map((lang) => {
        const active = language === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className={[
              'min-h-[32px] px-2 min-[360px]:px-2.5 py-1 rounded-[4px] font-semibold transition-colors cursor-pointer',
              active
                ? 'bg-[#243A35] text-[#F4F1E9]'
                : 'text-[#465853] hover:text-[#243A35]',
            ].join(' ')}
          >
            {lang === 'en' ? 'EN' : 'தமிழ்'}
          </button>
        );
      })}
    </div>
  );

  return (
    <header
      className={[
        'sticky top-0 z-40 w-full bg-white transition-shadow duration-200 border-b border-[#DDD7CB]',
        scrolled ? 'shadow-sm' : '',
      ].join(' ')}
    >
      <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 h-[72px] sm:h-[82px]">
          <Link
            to="/"
            className="inline-flex items-center rounded-md focus-visible:outline-offset-4 shrink-0"
            aria-label={t.meta.siteName}
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation — Four Core Pages */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'relative px-3.5 xl:px-4 py-2 text-[14.5px] font-medium rounded-md transition-colors whitespace-nowrap',
                    isActive
                      ? 'text-[#586BB0] font-semibold'
                      : 'text-[#243A35] hover:text-[#586BB0] hover:bg-[#FAF8F3]',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="ngf-nav-underline"
                        className="absolute inset-x-3.5 -bottom-[1px] h-[2.5px] rounded-full bg-[#CE272C]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {renderLanguageSwitcher()}
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md bg-[#586BB0] text-white text-sm font-semibold hover:bg-[#435494] transition-colors shadow-xs whitespace-nowrap"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 min-[360px]:gap-2 shrink-0">
            {renderLanguageSwitcher(true)}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 rounded-md border border-[#DDD7CB] bg-[#FAF8F3] text-[#243A35] hover:bg-[#EAECE6] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Clearly Marked Tamil Translation Placeholder Notice */}
      {language === 'ta' && (
        <div className="bg-[#EEF0F7] border-t border-[#D3D9EC] px-4 py-1.5 text-center">
          <p className="max-w-7xl mx-auto text-[11.5px] sm:text-xs font-medium text-[#243A35]">
            <span className="font-bold text-[#586BB0] mr-1.5">[{t.nav.tamilNoticeBadge}]</span>
            <span>{t.nav.tamilNoticeText}</span>
          </p>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#DDD7CB] bg-[#FAF8F3]"
          >
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-between min-h-[48px] px-4 py-3 rounded-md text-base font-medium transition-colors',
                      isActive
                        ? 'bg-[#EEF0F7] text-[#586BB0] font-semibold border-l-4 border-[#CE272C]'
                        : 'text-[#243A35] hover:bg-[#EAECE6]',
                    ].join(' ')
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-[#DDD7CB]">
                <Link
                  to="/get-involved"
                  className="flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-md bg-[#586BB0] text-white text-base font-semibold hover:bg-[#435494] transition-colors"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
