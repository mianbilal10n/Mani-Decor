import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center border border-[#E5E2DA] bg-[#F6F4EF] p-0.5 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en'
            ? 'bg-[#FFFFFF] text-[#0A0A0A] shadow-xs'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        aria-pressed={language === 'ur'}
        className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'ur'
            ? 'bg-[#FFFFFF] text-[#0A0A0A] shadow-xs'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
