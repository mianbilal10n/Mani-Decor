import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { businessConfig, PortfolioItem } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';
import { WhatsAppButton } from './WhatsAppButton';

export const PortfolioGallery: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [desktopPage, setDesktopPage] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'ALL'
      ? businessConfig.portfolio
      : businessConfig.portfolio.filter((item) => item.category === selectedCategory);

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(desktopPage, totalPages - 1);
  const desktopSlice = filteredItems.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setDesktopPage(0);
    setLightboxIndex(null);
  };

  const openLightbox = (item: PortfolioItem) => {
    const idx = filteredItems.findIndex((i) => i.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') isRTL ? showNextLightbox() : showPrevLightbox();
      if (e.key === 'ArrowRight') isRTL ? showPrevLightbox() : showNextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, isRTL, closeLightbox, showPrevLightbox, showNextLightbox]);

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="portfolio" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto">
        {/* Heading */}
        <div className="max-w-[740px] mx-auto text-center mb-10 sm:mb-12">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.portfolio.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.portfolio.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.portfolio.subheading}
          </p>
        </div>

        {/* Filter Controls */}
        <div
          role="group"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            type="button"
            onClick={() => handleCategoryChange('ALL')}
            aria-pressed={selectedCategory === 'ALL'}
            className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'ALL'
                ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
            } ${isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.12em]'}`}
          >
            {t.portfolio.allCategories}
          </button>

          {t.portfolio.categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                aria-pressed={active}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                    : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                } ${isRTL ? 'text-xs' : 'uppercase tracking-[0.12em]'}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Desktop Editorial Horizontal Gallery Experience */}
        <div className="hidden lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-page-${safePage}`}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -18 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 gap-6 items-stretch"
            >
              {desktopSlice.map((item, idx) => {
                // Editorial horizontal proportions: 5 cols, 4 cols, 3 cols (or balanced when < 3)
                const colSpan =
                  desktopSlice.length === 1
                    ? 'col-span-12'
                    : desktopSlice.length === 2
                    ? 'col-span-6'
                    : idx === 0
                    ? 'col-span-5'
                    : idx === 1
                    ? 'col-span-4'
                    : 'col-span-3';

                return (
                  <article
                    key={item.id}
                    className={`${colSpan} group bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col justify-between overflow-hidden`}
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      className="relative block w-full h-[380px] overflow-hidden bg-[#F6F4EF] text-start cursor-pointer"
                      aria-label={`Open ${item.title[language]} in lightbox`}
                    >
                      <LuxuryImage
                        src={item.image}
                        alt={item.title[language]}
                        objectPosition={item.imageFocus || 'center center'}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        fallbackTitle={item.title[language]}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-9 h-9 bg-[#0A0A0A]/75 text-[#FAF8F3] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </button>

                    <div className="p-5 flex flex-col gap-1.5">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8963E]">
                        {item.categoryLabel[language]}
                      </span>
                      <h3
                        className={`font-display text-xl font-medium text-[#0A0A0A] ${
                          isRTL ? 'font-urdu text-lg' : ''
                        }`}
                      >
                        {item.title[language]}
                      </h3>
                      <p className={`text-xs text-[#6B6B6B] ${isRTL ? 'font-urdu' : ''}`}>
                        {item.caption[language]}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Horizontal Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-7 flex items-center justify-between border-t border-[#E5E2DA] pt-5">
              <span className="text-xs text-[#6B6B6B] tabular-nums">
                {String(safePage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDesktopPage((p) => (p - 1 + totalPages) % totalPages)}
                  aria-label={t.portfolio.previousImage}
                  className="w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDesktopPage((p) => (p + 1) % totalPages)}
                  aria-label={t.portfolio.nextImage}
                  className="w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile & Tablet Vertical Masonry Gallery */}
        <div className="lg:hidden columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="break-inside-avoid bg-[#FFFFFF] border border-[#E5E2DA] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => openLightbox(item)}
                className={`block w-full overflow-hidden bg-[#F6F4EF] cursor-pointer ${
                  item.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]'
                }`}
              >
                <LuxuryImage
                  src={item.image}
                  alt={item.title[language]}
                  objectPosition={item.imageFocus || 'center center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title[language]}
                />
              </button>
              <div className="p-4">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#B8963E]">
                  {item.categoryLabel[language]}
                </span>
                <h3
                  className={`mt-1 font-display text-xl font-medium text-[#0A0A0A] ${
                    isRTL ? 'font-urdu text-lg' : ''
                  }`}
                >
                  {item.title[language]}
                </h3>
                <p className={`mt-1 text-xs text-[#6B6B6B] ${isRTL ? 'font-urdu' : ''}`}>
                  {item.caption[language]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Showcase Attribution Notice + Portfolio CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5E2DA] pt-6">
          <p className={`text-xs text-[#6B6B6B] max-w-[680px] ${isRTL ? 'font-urdu text-sm leading-[2]' : ''}`}>
            {t.portfolio.showcaseNotice}
          </p>
          <WhatsAppButton context="general" source="portfolio_cta" size="md" variant="gold" />
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title[language]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/94 flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.portfolio.closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full max-w-[1040px] flex items-center gap-3 sm:gap-6">
              <button
                type="button"
                onClick={isRTL ? showNextLightbox : showPrevLightbox}
                aria-label={t.portfolio.previousImage}
                className="w-11 h-11 shrink-0 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 flex flex-col items-center">
                <div className="w-full max-h-[70vh] overflow-hidden border border-[#FAF8F3]/15 bg-[#0A0A0A]">
                  <LuxuryImage
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title[language]}
                    objectPosition={activeLightboxItem.imageFocus || 'center center'}
                    priority
                    className="w-full max-h-[68vh] object-contain mx-auto"
                    fallbackTitle={activeLightboxItem.title[language]}
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#D4B45C]">
                    {activeLightboxItem.categoryLabel[language]}
                  </p>
                  <h3
                    className={`mt-1 font-display text-2xl text-[#FAF8F3] ${
                      isRTL ? 'font-urdu text-xl' : ''
                    }`}
                  >
                    {activeLightboxItem.title[language]}
                  </h3>
                  <p className={`mt-1 text-xs text-[#FAF8F3]/70 ${isRTL ? 'font-urdu' : ''}`}>
                    {activeLightboxItem.caption[language]}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={isRTL ? showPrevLightbox : showNextLightbox}
                aria-label={t.portfolio.nextImage}
                className="w-11 h-11 shrink-0 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
