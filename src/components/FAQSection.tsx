import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(businessConfig.faqs[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[920px] mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.faq.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.faq.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.faq.subheading}
          </p>
        </div>

        <div className="border-t border-[#E5E2DA] divide-y divide-[#E5E2DA] bg-[#FFFFFF] border-x border-b">
          {businessConfig.faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-start hover:bg-[#FAF8F3]/60 transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3 sm:gap-4">
                      <span className="font-display text-base text-[#B8963E] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span
                        className={`font-display text-xl sm:text-2xl font-medium text-[#0A0A0A] ${
                          isRTL ? 'font-urdu text-lg sm:text-xl leading-[1.9]' : ''
                        }`}
                      >
                        {item.question[language]}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 shrink-0 border border-[#E5E2DA] flex items-center justify-center text-[#B8963E]"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 sm:px-8 pb-6 ps-12 sm:ps-16"
                    >
                      <p
                        className={`text-sm sm:text-[15px] text-[#6B6B6B] leading-relaxed ${
                          isRTL ? 'font-urdu text-base leading-[2.2]' : ''
                        }`}
                      >
                        {item.answer[language]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
