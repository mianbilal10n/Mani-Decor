import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { businessConfig, ServiceItem } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';
import { WhatsAppButton, WhatsAppInquiryContext } from './WhatsAppButton';

interface ServicesSectionProps {
  onSelectService?: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { t, language, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const confirmedServices = businessConfig.services.filter((s) => s.confirmed);

  if (confirmedServices.length === 0) {
    return null;
  }

  const handleExplore = (service: ServiceItem) => {
    if (onSelectService) {
      onSelectService(service);
    }
    const plannerEl = document.getElementById('planner');
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto">
        {/* Section Header */}
        <div className="max-w-[720px] mx-auto text-center mb-14 sm:mb-16">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.services.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.services.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.services.subheading}
          </p>
        </div>

        {/* Asymmetrical Editorial Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {confirmedServices.map((service, index) => {
            // Asymmetrical rhythm: 1st and 6th and 11th span 2 columns on desktop
            const isFeatured = index % 5 === 0;
            const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: Math.min((index % 3) * 0.08, 0.24) }}
                className={`group bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col justify-between transition-colors duration-300 hover:border-[#B8963E]/70 ${
                  isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div
                    className={`overflow-hidden bg-[#F6F4EF] border-b border-[#E5E2DA] ${
                      isFeatured ? 'aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <LuxuryImage
                      src={service.image}
                      alt={service.title[language]}
                      objectPosition={service.imageFocus || 'center center'}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={service.title[language]}
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="font-display text-sm text-[#B8963E] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-semibold text-[#0A0A0A] ${
                        isRTL ? 'font-urdu text-xl leading-[1.9]' : 'text-2xl leading-snug'
                      }`}
                    >
                      {service.title[language]}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm text-[#6B6B6B] leading-relaxed ${
                        isRTL ? 'font-urdu leading-[2.1]' : ''
                      }`}
                    >
                      {service.description[language]}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#E5E2DA]/70 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleExplore(service)}
                    className={`inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer py-2 ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                    }`}
                  >
                    <span>{t.cta.exploreService}</span>
                    <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <WhatsAppButton
                    context={service.whatsappContextKey as WhatsAppInquiryContext}
                    detail={service.title.en}
                    source={`service_${service.id}`}
                    size="sm"
                    variant="outline"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
