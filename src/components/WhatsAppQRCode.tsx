import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { buildWhatsAppUrl } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { generateContextualWhatsAppMessage } from './WhatsAppButton';

export const WhatsAppQRCode: React.FC = () => {
  const { t, language } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(generateContextualWhatsAppMessage('general'));

  if (!whatsappUrl) {
    return null;
  }

  return (
    <div className="inline-flex flex-col items-center bg-[#FFFFFF] border border-[#E5E2DA] p-5 text-center">
      <div className="p-2 bg-[#FAF8F3] border border-[#E5E2DA]">
        <QRCodeSVG
          value={whatsappUrl}
          size={132}
          bgColor="#FAF8F3"
          fgColor="#0A0A0A"
          level="M"
        />
      </div>
      <p
        className={`mt-3 text-xs font-medium text-[#0A0A0A] ${
          language === 'ur' ? 'font-urdu text-sm' : 'tracking-[0.06em] uppercase'
        }`}
      >
        {t.contact.qrTitle}
      </p>
      <p className={`mt-1 text-xs text-[#6B6B6B] ${language === 'ur' ? 'font-urdu' : ''}`}>
        {t.contact.qrSubtitle}
      </p>
    </div>
  );
};
