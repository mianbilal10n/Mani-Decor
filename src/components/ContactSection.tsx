import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  buildCallUrl,
  buildDirectionsUrl,
  businessConfig,
  isAddressConfigured,
  isValidPhoneNumber,
  isValidWhatsAppNumber,
} from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [toastMessage, setToastMessage] = useState<string>('');

  const hasPhone = isValidPhoneNumber(businessConfig.contact.phone);
  const hasWhatsApp = isValidWhatsAppNumber(businessConfig.contact.whatsappNumber);
  const hasAddress = isAddressConfigured();
  const callUrl = buildCallUrl();
  const directionsUrl = buildDirectionsUrl();

  const hasSocial = Boolean(
    businessConfig.social.instagramUrl.trim() ||
      businessConfig.social.facebookUrl.trim() ||
      businessConfig.social.tiktokUrl.trim()
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(''), 2800);
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(t.cta.copiedToast);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const fullLocationText = [businessConfig.contact.address, businessConfig.contact.city]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ');

  const anyDetailConfigured =
    hasPhone ||
    hasWhatsApp ||
    hasAddress ||
    Boolean(businessConfig.contact.businessEmail.trim()) ||
    Boolean(businessConfig.contact.workingHours.trim());

  return (
    <section id="contact" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA] relative">
      <div className="max-w-[1260px] mx-auto">
        <div className="max-w-[700px] mx-auto text-center mb-14">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.contact.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.contact.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Business Contact Panel */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DA] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E2DA]">
                <div>
                  <span className="font-display text-3xl tracking-[0.18em] uppercase font-semibold text-[#0A0A0A]">
                    MANI DECOR
                  </span>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#B8963E]">
                    {businessConfig.brand.category[isRTL ? 'ur' : 'en']}
                  </p>
                </div>
              </div>

              {!anyDetailConfigured ? (
                <div className="py-8">
                  <p
                    className={`font-display text-2xl text-[#0A0A0A] mb-3 ${
                      isRTL ? 'font-urdu text-xl' : ''
                    }`}
                  >
                    {t.contact.pendingContactNote}
                  </p>
                  <p
                    className={`text-sm text-[#6B6B6B] leading-relaxed max-w-[540px] ${
                      isRTL ? 'font-urdu text-base leading-[2.1]' : ''
                    }`}
                  >
                    {t.contact.pendingNoticeBody}
                  </p>
                  <div className="mt-7">
                    <a
                      href="#planner"
                      className={`inline-flex items-center justify-center px-7 py-3.5 min-h-[44px] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors text-xs font-medium ${
                        isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                      }`}
                    >
                      {t.contact.openPlanner}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-[#E5E2DA]">
                  {hasPhone && (
                    <div className="py-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-[#B8963E] mt-1 shrink-0" aria-hidden="true" />
                        <div>
                          <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                            {t.contact.phoneLabel}
                          </span>
                          <span dir="ltr" className="text-base font-medium text-[#0A0A0A] tabular-nums">
                            {businessConfig.contact.phone}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {callUrl && (
                          <a
                            href={callUrl}
                            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors text-xs uppercase tracking-[0.14em]"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.cta.callNow}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopy(businessConfig.contact.phone)}
                          className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-[#E5E2DA] bg-[#FAF8F3] hover:border-[#B8963E] text-xs uppercase tracking-[0.14em] cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#B8963E]" aria-hidden="true" />
                          <span>{t.cta.copyNumber}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {hasWhatsApp && (
                    <div className="py-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                          {t.contact.whatsappLabel}
                        </span>
                        <span dir="ltr" className="text-base font-medium text-[#0A0A0A] tabular-nums">
                          {businessConfig.contact.whatsappNumber}
                        </span>
                      </div>
                      <WhatsAppButton context="general" source="contact_section" size="md" variant="gold" />
                    </div>
                  )}

                  {hasAddress && (
                    <div className="py-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#B8963E] mt-1 shrink-0" aria-hidden="true" />
                        <div>
                          <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                            {t.contact.locationLabel}
                          </span>
                          <span className="text-base text-[#0A0A0A]">{fullLocationText}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(fullLocationText)}
                          className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-[#E5E2DA] bg-[#FAF8F3] hover:border-[#B8963E] text-xs uppercase tracking-[0.14em] cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#B8963E]" aria-hidden="true" />
                          <span>{t.cta.copyAddress}</span>
                        </button>
                        {directionsUrl && (
                          <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors text-xs uppercase tracking-[0.14em]"
                          >
                            <span>{t.cta.getDirections}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {businessConfig.contact.serviceAreas.length > 0 && (
                    <div className="py-5">
                      <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B] mb-1">
                        {t.contact.serviceAreasLabel}
                      </span>
                      <p className="text-sm text-[#0A0A0A]">
                        {businessConfig.contact.serviceAreas.join(' · ')}
                      </p>
                    </div>
                  )}

                  {businessConfig.contact.businessEmail.trim() && (
                    <div className="py-5 flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#B8963E] shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                          {t.contact.emailLabel}
                        </span>
                        <a
                          href={`mailto:${businessConfig.contact.businessEmail}`}
                          className="text-sm text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                        >
                          {businessConfig.contact.businessEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {businessConfig.contact.workingHours.trim() && (
                    <div className="py-5 flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#B8963E] shrink-0" aria-hidden="true" />
                      <div>
                        <span className="block text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                          {t.contact.hoursLabel}
                        </span>
                        <span className="text-sm text-[#0A0A0A]">
                          {businessConfig.contact.workingHours}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Configured Social Media Links */}
            {hasSocial && (
              <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.16em]">
                {businessConfig.social.instagramUrl.trim() && (
                  <a
                    href={businessConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {businessConfig.social.facebookUrl.trim() && (
                  <a
                    href={businessConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {businessConfig.social.tiktokUrl.trim() && (
                  <a
                    href={businessConfig.social.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right Column: WhatsApp QR Code + Verified Map or Editorial Invitation */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {hasWhatsApp && <WhatsAppQRCode />}

            {hasAddress && businessConfig.contact.googleMapsEmbedUrl.trim() ? (
              <div className="flex-1 min-h-[280px] border border-[#E5E2DA] bg-[#FFFFFF] overflow-hidden">
                <iframe
                  title="Mani Decor Location Map"
                  src={businessConfig.contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[280px] border-0"
                />
              </div>
            ) : (
              <div className="flex-1 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E]/40 p-8 sm:p-10 flex flex-col items-center justify-center text-center">
                <p className="text-xs uppercase tracking-[0.24em] text-[#D4B45C] mb-3">
                  {businessConfig.brand.name}
                </p>
                <p dir="rtl" lang="ur" className="font-urdu text-xl text-[#FAF8F3] leading-[2.2]">
                  {businessConfig.brand.urduHeroAccent}
                </p>
                <div className="w-12 h-[1px] bg-[#B8963E] my-5" aria-hidden="true" />
                <p className="text-sm text-[#FAF8F3]/75 max-w-[340px] leading-relaxed">
                  {businessConfig.brand.tagline[isRTL ? 'ur' : 'en']}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-3 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] shadow-xl text-xs uppercase tracking-[0.14em]"
        >
          <Check className="w-4 h-4 text-[#D4B45C]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};
