import React, { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, businessConfig, isValidWhatsAppNumber } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';

export type WhatsAppInquiryContext =
  | 'general'
  | 'wedding-stage'
  | 'mehndi'
  | 'mayun'
  | 'nikkah'
  | 'barat'
  | 'walima'
  | 'engagement'
  | 'birthday'
  | 'floral'
  | 'customized'
  | 'style'
  | 'planner';

const CONTEXT_LABELS: Record<WhatsAppInquiryContext, string> = {
  general: 'an upcoming event decoration',
  'wedding-stage': 'Wedding Stage Decoration',
  mehndi: 'Mehndi Decoration',
  mayun: 'Mayun Decoration',
  nikkah: 'Nikkah Decoration',
  barat: 'Barat Stage Decoration',
  walima: 'Walima Decoration',
  engagement: 'Engagement Decoration',
  birthday: 'Birthday Decoration',
  floral: 'Floral Decoration',
  customized: 'Customized Theme Decoration',
  style: 'a signature decoration style',
  planner: 'a custom Decoration Planner inquiry',
};

export function generateContextualWhatsAppMessage(
  context: WhatsAppInquiryContext = 'general',
  detail?: string
): string {
  const subject = detail ? `${CONTEXT_LABELS[context]} (${detail})` : CONTEXT_LABELS[context];
  return `Assalam-o-Alaikum Mani Decor! I would like to inquire about ${subject}. Could you please share how we can discuss my event date, venue, and decoration ideas?`;
}

export function trackWhatsAppClick(source: string, context: string) {
  try {
    window.dispatchEvent(
      new CustomEvent('mani_decor_whatsapp_click', {
        detail: { source, context, timestamp: new Date().toISOString() },
      })
    );
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({
        event: 'whatsapp_inquiry_click',
        inquiry_source: source,
        inquiry_context: context,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}

interface WhatsAppButtonProps {
  context?: WhatsAppInquiryContext;
  detail?: string;
  customMessage?: string;
  source?: string;
  variant?: 'gold' | 'dark' | 'outline' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  fullWidth?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  context = 'general',
  detail,
  customMessage,
  source = 'cta',
  variant = 'gold',
  size = 'md',
  className = '',
  fullWidth = false,
}) => {
  const { language } = useLanguage();
  const message = customMessage || generateContextualWhatsAppMessage(context, detail);
  const href = buildWhatsAppUrl(message);

  // Strictly hide WhatsApp action until a valid WhatsApp number is configured
  if (!href) {
    return null;
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-[11px] tracking-[0.16em]',
    md: 'px-6 py-3 text-xs tracking-[0.18em]',
    lg: 'px-8 py-3.5 text-xs tracking-[0.2em]',
  };

  const variantClasses = {
    gold: 'bg-[#B8963E] text-[#FFFFFF] hover:bg-[#A38332] border border-[#B8963E]',
    dark: 'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#1E1E1E] border border-[#0A0A0A]',
    outline: 'bg-transparent text-[#0A0A0A] border border-[#B8963E] hover:bg-[#B8963E] hover:text-[#FFFFFF]',
    ivory: 'bg-[#FAF8F3] text-[#0A0A0A] border border-[#FAF8F3] hover:bg-[#D4B45C] hover:border-[#D4B45C]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, detail || context)}
      className={`inline-flex items-center justify-center gap-2.5 font-medium uppercase whitespace-nowrap shrink-0 transition-all duration-200 min-h-[42px] ${
        sizeClasses[size]
      } ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${
        language === 'ur' ? 'tracking-normal' : ''
      } ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>INQUIRE ON WHATSAPP</span>
    </a>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isConfigured = isValidWhatsAppNumber(businessConfig.contact.whatsappNumber);
  const href = buildWhatsAppUrl(generateContextualWhatsAppMessage('general'));

  useEffect(() => {
    if (!href || dismissed) return;
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [href, dismissed]);

  // Strictly hide floating button when no valid WhatsApp number is configured
  if (!href || !isConfigured) {
    return null;
  }

  return (
    <div
      className={`fixed bottom-5 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] ${
        isRTL ? 'left-5 items-start' : 'right-5 items-end'
      }`}
    >
      {showGreeting && !dismissed && (
        <div
          role="status"
          className="relative max-w-[280px] bg-[#FFFFFF] text-[#0A0A0A] border border-[#E5E2DA] shadow-lg p-4 pr-8 text-xs leading-relaxed"
        >
          <button
            type="button"
            onClick={() => {
              setDismissed(true);
              setShowGreeting(false);
            }}
            aria-label={t.floatingWa.dismiss}
            className="absolute top-2 right-2 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('floating_greeting', 'general')}
            className={`block hover:text-[#B8963E] transition-colors ${isRTL ? 'font-urdu text-right' : ''}`}
          >
            {t.floatingWa.greeting}
          </a>
        </div>
      )}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="INQUIRE ON WHATSAPP"
        onClick={() => trackWhatsAppClick('floating_button', 'general')}
        className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-[#FFFFFF] shadow-xl flex items-center justify-center hover:scale-105 transition-transform duration-200"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-wa-ring pointer-events-none"
        />
        <MessageCircle className="w-7 h-7 relative z-10 fill-current" aria-hidden="true" />
      </a>
    </div>
  );
};
