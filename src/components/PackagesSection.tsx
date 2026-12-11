import React from 'react';
import { Check } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export const PackagesSection: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const confirmedPackages = businessConfig.packages.filter((pkg) => pkg.confirmed);

  // Strictly hide packages until owner confirms their details
  if (confirmedPackages.length === 0) {
    return null;
  }

  return (
    <section id="packages" className="bg-[#FAF8F3] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-14">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.packages.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.packages.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.packages.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {confirmedPackages.map((pkg, idx) => (
            <article
              key={pkg.id}
              className="bg-[#FFFFFF] border border-[#E5E2DA] p-8 flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-sm text-[#B8963E] tabular-nums">
                  0{idx + 1}
                </span>
                <h3
                  className={`mt-2 font-display text-3xl font-medium text-[#0A0A0A] ${
                    isRTL ? 'font-urdu text-2xl' : ''
                  }`}
                >
                  {pkg.name[language]}
                </h3>
                <div className="w-10 h-[1px] bg-[#B8963E] my-5" aria-hidden="true" />
                <p
                  className={`text-sm text-[#6B6B6B] leading-relaxed ${
                    isRTL ? 'font-urdu leading-[2.1]' : ''
                  }`}
                >
                  {pkg.description[language]}
                </p>

                {pkg.inclusions.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-[#E5E2DA] pt-5">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#0A0A0A]">
                        <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className={isRTL ? 'font-urdu' : ''}>{inc[language]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5E2DA]">
                <WhatsAppButton
                  context="general"
                  detail={pkg.name.en}
                  source={`package_${pkg.id}`}
                  size="md"
                  variant="gold"
                  fullWidth
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
