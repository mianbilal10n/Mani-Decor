import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';

export const Testimonials: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const confirmedTestimonials = businessConfig.testimonials.filter((item) => item.confirmed);

  // Strictly hide section until genuine client testimonials are supplied
  if (confirmedTestimonials.length === 0) {
    return null;
  }

  const current = confirmedTestimonials[activeIndex % confirmedTestimonials.length];

  const prev = () => {
    setActiveIndex((i) => (i - 1 + confirmedTestimonials.length) % confirmedTestimonials.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % confirmedTestimonials.length);
  };

  return (
    <section id="testimonials" className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[860px] mx-auto text-center">
        <p
          className={`text-xs font-medium text-[#B8963E] mb-3 ${
            isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
          }`}
        >
          {t.testimonials.eyebrow}
        </p>
        <h2
          className={`font-display font-medium text-[#0A0A0A] mb-10 ${
            isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
          }`}
        >
          {t.testimonials.heading}
        </h2>

        <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-8 sm:p-12">
          <div className="flex items-center justify-center gap-1 mb-6" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: Math.max(1, Math.min(5, current.rating)) }).map((_, idx) => (
              <Star key={idx} className="w-4 h-4 text-[#B8963E] fill-[#B8963E]" aria-hidden="true" />
            ))}
          </div>

          <blockquote className="font-display text-2xl sm:text-3xl italic text-[#0A0A0A] leading-relaxed">
            “{current.review}”
          </blockquote>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#6B6B6B]">
            <span className="font-medium text-[#0A0A0A]">{current.customerName}</span>
            <span aria-hidden="true">·</span>
            <span>{current.eventType}</span>
          </div>

          {confirmedTestimonials.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
