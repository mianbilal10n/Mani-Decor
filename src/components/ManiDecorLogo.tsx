import React from 'react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface ManiDecorLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ManiDecorLogo: React.FC<ManiDecorLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const { language } = useLanguage();
  const textColor = variant === 'light' ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const taglineColor = variant === 'light' ? 'text-[#D4B45C]' : 'text-[#6B6B6B]';

  const emblemSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const wordmarkSizes = {
    sm: 'text-lg sm:text-xl tracking-[0.18em]',
    md: 'text-xl sm:text-2xl tracking-[0.2em]',
    lg: 'text-3xl sm:text-4xl tracking-[0.24em]',
  };

  if (businessConfig.brand.logoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
        <img
          src={businessConfig.brand.logoUrl}
          alt={businessConfig.brand.name}
          referrerPolicy="no-referrer"
          className={`${emblemSizes[size]} object-contain`}
        />
        <div className="flex flex-col">
          <span className={`font-display font-semibold uppercase whitespace-nowrap ${wordmarkSizes[size]} ${textColor}`}>
            {businessConfig.brand.name}
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[10px] tracking-[0.24em] uppercase whitespace-nowrap ${taglineColor} ${
                language === 'ur' ? 'font-urdu tracking-normal text-xs' : ''
              }`}
            >
              {businessConfig.brand.tagline[language]}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {/* Minimal antique-gold geometric arch & floral crest */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={`${emblemSizes[size]} shrink-0 text-[#B8963E]`}
      >
        <path
          d="M8 38V19C8 11.268 14.268 5 22 5C29.732 5 36 11.268 36 19V38"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M12.5 38V19.5C12.5 14.253 16.753 10 22 10C27.247 10 31.5 14.253 31.5 19.5V38"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />
        <path
          d="M22 14L24.2 19.8L30 22L24.2 24.2L22 30L19.8 24.2L14 22L19.8 19.8L22 14Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <line x1="6" y1="38" x2="38" y2="38" stroke="currentColor" strokeWidth="1.1" />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-display font-semibold uppercase whitespace-nowrap leading-none ${wordmarkSizes[size]} ${textColor}`}
        >
          {businessConfig.brand.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[10px] tracking-[0.24em] uppercase whitespace-nowrap ${taglineColor} ${
              language === 'ur' ? 'font-urdu tracking-normal text-xs leading-relaxed' : ''
            }`}
          >
            {businessConfig.brand.tagline[language]}
          </span>
        )}
      </div>
    </div>
  );
};
