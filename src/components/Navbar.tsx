import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ManiDecorLogo } from './ManiDecorLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '../i18n/LanguageContext';

export const Navbar: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-[#E5E2DA] shadow-[0_1px_12px_rgba(10,10,10,0.04)]'
          : 'bg-[#FAF8F3]/90 backdrop-blur-sm border-[#E5E2DA]/70'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#home"
          aria-label="Mani Decor Home"
          className="shrink-0 focus-visible:outline-none"
        >
          <ManiDecorLogo size="sm" variant="dark" />
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7 text-[13px] font-medium text-[#0A0A0A]/80"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#B8963E] transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B8963E] hover:after:w-full after:transition-all after:duration-200 ${
                isRTL ? 'font-urdu text-sm leading-normal' : 'tracking-[0.04em]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Zone */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <WhatsAppButton context="general" source="navbar" size="sm" variant="gold" />
        </div>

        {/* Tablet/Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2.5 shrink-0">
          <div className="lg:hidden">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            className="inline-flex items-center justify-center w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-[#FAF8F3] border-t border-[#E5E2DA] px-5 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E5E2DA]">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className={`py-3.5 text-sm font-medium text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                  isRTL ? 'font-urdu text-base' : 'tracking-[0.05em]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 pt-4 border-t border-[#E5E2DA] flex flex-col gap-3">
            <WhatsAppButton
              context="general"
              source="mobile_menu"
              size="md"
              variant="gold"
              fullWidth
            />
          </div>
        </div>
      )}
    </header>
  );
};
