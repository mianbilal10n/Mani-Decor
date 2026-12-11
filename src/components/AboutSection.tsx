import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';

export const AboutSection: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Imagery Composition with Arch Mask & Antique-Gold Border */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative"
        >
          {/* Decorative Antique-Gold Architectural Arch Frame */}
          <div className="relative p-3 sm:p-4 border border-[#B8963E]/45 bg-[#FFFFFF]">
            <div className="overflow-hidden aspect-[4/3] sm:aspect-[16/11] relative">
              <LuxuryImage
                src={businessConfig.images.aboutPrimary}
                alt={
                  language === 'ur'
                    ? 'مانی ڈیکور کا خوبصورت شادی اسٹیج اور پھولوں کی سجاوٹ'
                    : 'Luxury Pakistani wedding stage floral backdrop styled in warm ivory and antique gold'
                }
                className="w-full h-full object-cover"
                fallbackTitle="Mani Decor"
              />
            </div>

            {/* Secondary Inset Detail Frame on Desktop */}
            <div className="hidden sm:block mt-4 pt-4 border-t border-[#E5E2DA]">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-5 aspect-[4/3] overflow-hidden border border-[#E5E2DA]">
                  <LuxuryImage
                    src={businessConfig.images.aboutSecondary}
                    alt={
                      language === 'ur'
                        ? 'نکاح کی تقریب کے لیے سفید پھولوں کی نازک سجاوٹ'
                        : 'Serene Nikkah jasmine floral curtain and gold arch styling'
                    }
                    className="w-full h-full object-cover"
                    fallbackTitle="Nikkah Styling"
                  />
                </div>
                <div className="col-span-7 px-2">
                  <p
                    className={`text-xs text-[#B8963E] font-medium mb-1.5 ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.2em]'
                    }`}
                  >
                    {businessConfig.brand.name}
                  </p>
                  <p
                    className={`text-sm text-[#6B6B6B] leading-relaxed ${
                      isRTL ? 'font-urdu leading-[2.1]' : ''
                    }`}
                  >
                    {t.about.lead}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Decorative Line Art */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 40"
            fill="none"
            className="hidden lg:block w-28 h-10 text-[#B8963E]/60 mt-4 mx-auto"
          >
            <line x1="0" y1="20" x2="46" y2="20" stroke="currentColor" strokeWidth="1" />
            <path d="M60 10L66 20L60 30L54 20L60 10Z" stroke="currentColor" strokeWidth="1" />
            <line x1="74" y1="20" x2="120" y2="20" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Right Editorial Copy */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.about.eyebrow}
          </p>

          <h2
            className={`font-display font-medium text-[#0A0A0A] leading-[1.15] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-4xl lg:text-[44px]'
            }`}
          >
            {t.about.heading}
          </h2>

          <div className="w-14 h-[1px] bg-[#B8963E] my-6" aria-hidden="true" />

          <div
            className={`space-y-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            <p>{t.about.bodyOne}</p>
            <p>{t.about.bodyTwo}</p>
          </div>

          {/* Editorial Pillars separated by hairline dividers */}
          <div className="mt-9 border-t border-[#E5E2DA] divide-y divide-[#E5E2DA]">
            {t.about.pillars.map((pillar, idx) => (
              <div key={pillar.title} className="py-4 flex items-start gap-4">
                <span className="font-display text-lg text-[#B8963E] tabular-nums shrink-0 mt-0.5">
                  0{idx + 1}.
                </span>
                <div>
                  <h3
                    className={`font-editorial font-medium text-[#0A0A0A] ${
                      isRTL ? 'font-urdu text-base' : 'text-base'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm text-[#6B6B6B] ${
                      isRTL ? 'font-urdu leading-[2]' : 'leading-relaxed'
                    }`}
                  >
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
