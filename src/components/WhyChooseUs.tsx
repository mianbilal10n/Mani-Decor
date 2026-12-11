import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarCheck, Compass, Flower2, Layers, Palette, Ruler } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ICONS = [Compass, Palette, Ruler, Flower2, Layers, CalendarCheck];

export const WhyChooseUs: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-14">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.whyChoose.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.whyChoose.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#E5E2DA]">
          {t.whyChoose.items.map((item, idx) => {
            const IconComponent = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="bg-[#FFFFFF] p-8 sm:p-9 border-e border-b border-[#E5E2DA] flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 border border-[#B8963E]/40 bg-[#FAF8F3] flex items-center justify-center text-[#B8963E] mb-6">
                    <IconComponent className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <h3
                    className={`font-display text-2xl font-medium text-[#0A0A0A] ${
                      isRTL ? 'font-urdu text-xl leading-[1.8]' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm text-[#6B6B6B] leading-relaxed ${
                      isRTL ? 'font-urdu leading-[2.1]' : ''
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
