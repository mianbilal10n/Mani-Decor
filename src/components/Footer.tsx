import React from 'react';
import {
  businessConfig,
  isAddressConfigured,
  isValidPhoneNumber,
} from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { ManiDecorLogo } from './ManiDecorLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const confirmedServices = businessConfig.services.filter((s) => s.confirmed).slice(0, 8);
  const hasPhone = isValidPhoneNumber(businessConfig.contact.phone);
  const hasAddress = isAddressConfigured();

  const fullAddress = [businessConfig.contact.address, businessConfig.contact.city]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ');

  return (
    <footer className="bg-[#0A0A0A] text-[#FAF8F3] pt-16 sm:pt-20 pb-10 px-5 sm:px-8">
      <div className="max-w-[1320px] mx-auto">
        {/* Top Wordmark Row */}
        <div className="pb-12 border-b border-[#FAF8F3]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <ManiDecorLogo variant="light" size="lg" showTagline />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <p dir="rtl" lang="ur" className="font-urdu text-lg text-[#D4B45C]">
              {businessConfig.brand.urduClosingMessage}
            </p>
            <WhatsAppButton context="general" source="footer" size="md" variant="gold" />
          </div>
        </div>

        {/* Links & Confirmed Details Grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#FAF8F3]/15">
          {/* Quick Navigation */}
          <div>
            <h3
              className={`text-xs font-medium text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.2em]'
              }`}
            >
              {t.footer.quickNav}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/80">
              <li>
                <a href="#home" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#styles" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.styles}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.portfolio}
                </a>
              </li>
              <li>
                <a href="#planner" className="hover:text-[#D4B45C] transition-colors">
                  {t.planner.heading}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4B45C] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Confirmed Decoration Services */}
          <div className="lg:col-span-2">
            <h3
              className={`text-xs font-medium text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.2em]'
              }`}
            >
              {t.footer.servicesTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#FAF8F3]/80">
              {confirmedServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className={`hover:text-[#D4B45C] transition-colors ${
                      isRTL ? 'font-urdu' : ''
                    }`}
                  >
                    {service.title[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Contact & Social Links */}
          <div>
            <h3
              className={`text-xs font-medium text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.2em]'
              }`}
            >
              {t.footer.connectTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/80">
              {hasPhone && (
                <p dir="ltr" className="tabular-nums">
                  {businessConfig.contact.phone}
                </p>
              )}
              {hasAddress && <p>{fullAddress}</p>}
              {!hasPhone && !hasAddress && (
                <p className={`text-[#FAF8F3]/65 text-xs leading-relaxed ${isRTL ? 'font-urdu text-sm' : ''}`}>
                  {t.contact.pendingContactNote}
                </p>
              )}

              <div className="pt-2 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-[#D4B45C]">
                {businessConfig.social.instagramUrl.trim() && (
                  <a
                    href={businessConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {businessConfig.social.facebookUrl.trim() && (
                  <a
                    href={businessConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {businessConfig.social.tiktokUrl.trim() && (
                  <a
                    href={businessConfig.social.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    TikTok
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/55">
          <p>
            © {new Date().getFullYear()} {businessConfig.brand.name}. {t.footer.rights}
          </p>
          <p className="uppercase tracking-[0.22em] text-[#D4B45C]/80 text-[10px]">
            EVENT DECORATION · STYLING · CELEBRATIONS
          </p>
        </div>
      </div>
    </footer>
  );
};
