import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export const DecorationProcess: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="process" className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-14 sm:mb-16">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.process.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.process.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.process.subheading}
          </p>
        </div>

        <div className="relative">
          {/* Connecting Delicate Antique-Gold Line on Desktop */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-[1px] bg-[#B8963E]/60 origin-left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.process.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 bg-[#FFFFFF] border border-[#B8963E] flex items-center justify-center font-display text-xl font-semibold text-[#B8963E] tabular-nums mb-6">
                  {step.number}
                </div>
                <h3
                  className={`font-display text-2xl font-medium text-[#0A0A0A] ${
                    isRTL ? 'font-urdu text-xl leading-[1.8]' : ''
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-3 text-sm text-[#6B6B6B] leading-relaxed max-w-[280px] ${
                    isRTL ? 'font-urdu leading-[2.1]' : ''
                  }`}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
