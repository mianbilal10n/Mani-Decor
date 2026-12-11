import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';

export const BeforeAfterSlider: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, ratio));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section id="transformation" className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-12">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.beforeAfter.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.beforeAfter.subheading}
          </p>
        </div>

        {/* Interactive Comparison Canvas */}
        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.heading}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[620px] overflow-hidden border border-[#B8963E]/50 bg-[#0A0A0A] select-none touch-none cursor-ew-resize"
        >
          {/* After Image (Full Background) */}
          <LuxuryImage
            src={businessConfig.images.afterRoom}
            alt={
              language === 'ur'
                ? 'شادی کے لیے مکمل سجایا گیا ہال'
                : 'Luxury banquet hall transformed with ivory and antique gold wedding stage, floral ceiling runners, and candlelit tables'
            }
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            fallbackTitle="After Transformation"
          />

          {/* Before Image (Clipped Left Region) */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0 pointer-events-none"
          >
            <LuxuryImage
              src={businessConfig.images.beforeRoom}
              alt={
                language === 'ur'
                  ? 'سجاوٹ سے پہلے سادہ اور خالی ایونٹ ہال'
                  : 'Bare luxury banquet hall interior before wedding decoration installation'
              }
              className="w-full h-full object-cover"
              fallbackTitle="Before Styling"
            />
          </div>

          {/* Corner Labels */}
          <div className="absolute top-4 left-4 bg-[#0A0A0A]/80 text-[#FAF8F3] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] pointer-events-none">
            {t.beforeAfter.beforeLabel}
          </div>
          <div className="absolute top-4 right-4 bg-[#0A0A0A]/80 text-[#D4B45C] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] pointer-events-none">
            {t.beforeAfter.afterLabel}
          </div>

          {/* Divider Line & Grab Handle */}
          <div
            style={{ left: `${position}%` }}
            className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-[#D4B45C] pointer-events-none"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A0A0A] border-2 border-[#D4B45C] text-[#D4B45C] shadow-lg flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        <p className={`mt-4 text-center text-xs text-[#6B6B6B] ${isRTL ? 'font-urdu text-sm' : ''}`}>
          {t.beforeAfter.dragHint}
        </p>
      </div>
    </section>
  );
};
