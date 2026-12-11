import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const MarqueeSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const items = t.marquee;

  const renderTrack = (prefix: string) => (
    <div className="flex items-center shrink-0">
      {items.map((word, index) => {
        const isOutlined = index % 2 === 1;
        return (
          <React.Fragment key={`${prefix}-${word}-${index}`}>
            <span
              className={`px-6 sm:px-9 font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.14em] whitespace-nowrap select-none ${
                isRTL ? 'font-urdu tracking-normal text-2xl sm:text-3xl' : 'uppercase'
              } ${
                isOutlined && !isRTL
                  ? 'text-stroke-gold font-normal'
                  : isOutlined && isRTL
                  ? 'text-[#B8963E] font-normal'
                  : 'text-[#0A0A0A] font-medium'
              }`}
            >
              {word}
            </span>
            <span aria-hidden="true" className="text-[#B8963E] text-sm select-none">
              ◆
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <section
      id="marquee"
      aria-label="Celebration categories"
      className="bg-[#F6F4EF] border-y border-[#E5E2DA] py-5 sm:py-6 overflow-hidden"
    >
      <div className="animate-marquee" dir="ltr">
        {renderTrack('track-a')}
        {renderTrack('track-b')}
      </div>
    </section>
  );
};
