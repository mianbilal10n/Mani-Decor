import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { businessConfig, DecorationStyleItem } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';
import { WhatsAppButton } from './WhatsAppButton';

interface DecorationStylesProps {
  onSelectStyle?: (styleNameEn: string) => void;
}

export const DecorationStyles: React.FC<DecorationStylesProps> = ({ onSelectStyle }) => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const confirmedStyles = businessConfig.styles.filter((s) => s.confirmed);
  const [activeStyleId, setActiveStyleId] = useState<string>(confirmedStyles[0]?.id || '');

  if (confirmedStyles.length === 0) {
    return null;
  }

  const activeStyle: DecorationStyleItem =
    confirmedStyles.find((s) => s.id === activeStyleId) || confirmedStyles[0];

  const handleExploreStyle = (style: DecorationStyleItem) => {
    if (onSelectStyle) {
      onSelectStyle(style.name.en);
    }
    const plannerEl = document.getElementById('planner');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="styles" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto">
        {/* Header */}
        <div className="max-w-[720px] mx-auto text-center mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.styles.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.styles.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.styles.subheading}
          </p>
        </div>

        {/* Desktop Interactive Editorial Tabs + Featured Showcase */}
        <div className="hidden lg:block">
          {/* Style Tabs */}
          <div
            role="tablist"
            aria-label={t.styles.heading}
            className="grid grid-cols-4 border border-[#E5E2DA] bg-[#FFFFFF] mb-8"
          >
            {confirmedStyles.map((style, idx) => {
              const isActive = style.id === activeStyle.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStyleId(style.id)}
                  className={`relative px-6 py-5 text-start transition-colors duration-200 border-e last:border-e-0 border-[#E5E2DA] cursor-pointer ${
                    isActive ? 'bg-[#0A0A0A] text-[#FAF8F3]' : 'bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F6F4EF]'
                  }`}
                >
                  <span
                    className={`block text-[11px] tabular-nums mb-1 ${
                      isActive ? 'text-[#D4B45C]' : 'text-[#B8963E]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`block font-display text-xl font-medium ${
                      isRTL ? 'font-urdu text-lg' : ''
                    }`}
                  >
                    {style.name[language]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Collection Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 bg-[#FFFFFF] border border-[#E5E2DA] items-stretch"
            >
              <div className="col-span-7 aspect-[16/10] overflow-hidden bg-[#F6F4EF]">
                <LuxuryImage
                  src={activeStyle.image}
                  alt={activeStyle.name[language]}
                  objectPosition={activeStyle.imageFocus || 'center center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeStyle.name[language]}
                />
              </div>

              <div className="col-span-5 p-10 flex flex-col justify-between">
                <div>
                  <p
                    className={`text-xs text-[#B8963E] font-medium mb-3 ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                    }`}
                  >
                    {activeStyle.subtitle[language]}
                  </p>
                  <h3
                    className={`font-display font-medium text-[#0A0A0A] ${
                      isRTL ? 'font-urdu text-3xl leading-[1.8]' : 'text-4xl'
                    }`}
                  >
                    {activeStyle.name[language]}
                  </h3>
                  <div className="w-12 h-[1px] bg-[#B8963E] my-5" aria-hidden="true" />
                  <p
                    className={`text-[#6B6B6B] leading-relaxed ${
                      isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px]'
                    }`}
                  >
                    {activeStyle.description[language]}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E5E2DA]">
                    <span
                      className={`block text-[11px] text-[#6B6B6B] mb-1 ${
                        isRTL ? 'font-urdu text-xs' : 'uppercase tracking-[0.16em]'
                      }`}
                    >
                      {t.styles.paletteLabel}
                    </span>
                    <span
                      className={`text-sm font-medium text-[#0A0A0A] ${
                        isRTL ? 'font-urdu' : ''
                      }`}
                    >
                      {activeStyle.paletteNote[language]}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleExploreStyle(activeStyle)}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[42px] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors text-xs font-medium whitespace-nowrap cursor-pointer ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    <span>{t.cta.exploreStyle}</span>
                    <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <WhatsAppButton
                    context="style"
                    detail={activeStyle.name.en}
                    source={`style_${activeStyle.id}`}
                    size="md"
                    variant="outline"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Stacked Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {confirmedStyles.map((style) => (
            <article
              key={style.id}
              className="bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E5E2DA]">
                  <LuxuryImage
                    src={style.image}
                    alt={style.name[language]}
                    objectPosition={style.imageFocus || 'center center'}
                    className="w-full h-full object-cover"
                    fallbackTitle={style.name[language]}
                  />
                </div>
                <div className="p-6">
                  <p
                    className={`text-xs text-[#B8963E] font-medium mb-2 ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.15em]'
                    }`}
                  >
                    {style.subtitle[language]}
                  </p>
                  <h3
                    className={`font-display font-semibold text-[#0A0A0A] ${
                      isRTL ? 'font-urdu text-2xl leading-[1.8]' : 'text-2xl'
                    }`}
                  >
                    {style.name[language]}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm text-[#6B6B6B] leading-relaxed ${
                      isRTL ? 'font-urdu leading-[2.1]' : ''
                    }`}
                  >
                    {style.description[language]}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleExploreStyle(style)}
                  className={`inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A] hover:text-[#B8963E] transition-colors py-2 cursor-pointer ${
                    isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                  }`}
                >
                  <span>{t.cta.exploreStyle}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <WhatsAppButton
                  context="style"
                  detail={style.name.en}
                  source={`style_mobile_${style.id}`}
                  size="sm"
                  variant="outline"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
