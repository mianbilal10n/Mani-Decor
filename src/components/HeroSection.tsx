import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { businessConfig, isValidWhatsAppNumber } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export const HeroSection: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const slides = businessConfig.images.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const whatsappConfigured = isValidWhatsAppNumber(businessConfig.contact.whatsappNumber);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    if (shouldReduceMotion || slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, slides.length]);

  return (
    <section
      id="home"
      className="relative min-h-[86vh] sm:min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] text-[#FAF8F3] py-20 px-5 sm:px-8"
    >
      {/* Slowly Crossfading Decoration Photography with Gentle Desktop Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
        aria-hidden="true"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.img
              key={slide.id}
              src={slide.src}
              alt={slide.alt[language]}
              referrerPolicy="no-referrer"
              loading={index === 0 ? 'eager' : 'lazy'}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive && !shouldReduceMotion ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: 7, ease: 'easeOut' },
              }}
              style={{ objectPosition: slide.focus || 'center center' }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          );
        })}
      </motion.div>

      {/* Dark Scrim for High-Contrast Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/55 to-[#0A0A0A]/78 pointer-events-none"
      />

      {/* Subtle Warm Antique-Gold Bokeh Accents */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[18%] left-[14%] w-56 h-56 rounded-full bg-[#D4B45C]/12 blur-3xl" />
        <div className="absolute bottom-[20%] right-[12%] w-72 h-72 rounded-full bg-[#B8963E]/10 blur-3xl" />
      </div>

      {/* Strictly CENTER-ALIGNED Content on Desktop, Tablet, and Mobile */}
      <div className="relative z-10 max-w-[900px] mx-auto flex flex-col items-center text-center">
        {/* Small Uppercase Labels */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`text-[11px] sm:text-xs text-[#D4B45C] font-medium mb-5 ${
            isRTL ? 'font-urdu text-sm tracking-normal' : 'uppercase tracking-[0.26em]'
          }`}
        >
          {t.hero.kicker}
        </motion.p>

        {/* Fine Gold Divider */}
        <motion.div
          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-16 h-[1px] bg-[#D4B45C]/70 mb-7"
          aria-hidden="true"
        />

        {/* Headline */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={`font-display font-medium text-[#FAF8F3] leading-[1.12] text-balance ${
            isRTL
              ? 'font-urdu text-3xl sm:text-5xl lg:text-6xl leading-[1.7]'
              : 'text-4xl sm:text-5xl md:text-6xl lg:text-[64px]'
          }`}
        >
          {t.hero.headlinePrefix}{' '}
          <span className={`text-[#D4B45C] ${isRTL ? '' : 'italic font-normal'}`}>
            {t.hero.headlineHighlight}
          </span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-6 max-w-[660px] text-[#FAF8F3]/88 leading-relaxed ${
            isRTL ? 'font-urdu text-base sm:text-lg leading-[2.2]' : 'text-base sm:text-[17px] font-light'
          }`}
        >
          {t.hero.supportingText}
        </motion.p>

        {/* Urdu Accent */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-urdu text-lg sm:text-xl text-[#D4B45C] tracking-normal"
        >
          {businessConfig.brand.urduHeroAccent}
        </motion.p>

        {/* Centered Action Buttons */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#services"
            className={`inline-flex items-center justify-center px-8 py-3.5 min-h-[46px] bg-[#FAF8F3] text-[#0A0A0A] border border-[#FAF8F3] hover:bg-[#D4B45C] hover:border-[#D4B45C] transition-colors duration-200 text-xs font-medium whitespace-nowrap w-full sm:w-auto ${
              isRTL ? 'font-urdu text-sm tracking-normal' : 'uppercase tracking-[0.18em]'
            }`}
          >
            {t.cta.exploreDecorations}
          </a>

          {whatsappConfigured ? (
            <WhatsAppButton
              context="general"
              source="hero"
              size="lg"
              variant="gold"
              className="w-full sm:w-auto"
            />
          ) : (
            <a
              href="#planner"
              className={`inline-flex items-center justify-center px-8 py-3.5 min-h-[46px] bg-transparent text-[#FAF8F3] border border-[#D4B45C] hover:bg-[#B8963E] hover:border-[#B8963E] transition-colors duration-200 text-xs font-medium whitespace-nowrap w-full sm:w-auto ${
                isRTL ? 'font-urdu text-sm tracking-normal' : 'uppercase tracking-[0.18em]'
              }`}
            >
              {t.cta.planYourDecor}
            </a>
          )}
        </motion.div>

        {/* Slide Indicator Dots (Functional Photo Switcher) */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="group" aria-label="Hero showcase slides">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View decoration slide ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-[#D4B45C]' : 'w-3 bg-[#FAF8F3]/40 hover:bg-[#FAF8F3]/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#marquee"
        aria-label={t.hero.scrollPrompt}
        className="relative z-10 mt-10 inline-flex flex-col items-center gap-1.5 text-[#FAF8F3]/70 hover:text-[#D4B45C] transition-colors"
      >
        <span className={`text-[10px] ${isRTL ? 'font-urdu text-xs' : 'uppercase tracking-[0.24em]'}`}>
          {t.hero.scrollPrompt}
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
};
