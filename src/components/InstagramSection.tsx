import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { businessConfig, GENERATED_IMAGES, isInstagramConfigured } from '../config/BusinessConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LuxuryImage } from './LuxuryImage';

export const InstagramSection: React.FC = () => {
  const { t, isRTL } = useLanguage();

  // Strictly hide section if no Instagram account is configured
  if (!isInstagramConfigured()) {
    return null;
  }

  const tiles = [
    { src: GENERATED_IMAGES.weddingStage, alt: 'Wedding Stage Styling' },
    { src: GENERATED_IMAGES.mehndiSetup, alt: 'Mehndi Marigold & Brass Lanterns' },
    { src: GENERATED_IMAGES.floralReception, alt: 'Candlelit Reception Tablescape' },
    { src: GENERATED_IMAGES.nikkahFloral, alt: 'Nikkah Jasmine Floral Arch' },
  ];

  return (
    <section id="instagram" className="bg-[#F6F4EF] py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className={`text-xs font-medium text-[#B8963E] mb-2 ${
                isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
              }`}
            >
              {t.instagram.eyebrow}
            </p>
            <h2
              className={`font-display font-medium text-[#0A0A0A] ${
                isRTL ? 'font-urdu text-3xl leading-[1.8]' : 'text-3xl sm:text-4xl'
              }`}
            >
              {t.instagram.heading}
            </h2>
            <p className="mt-1 text-sm text-[#6B6B6B]">{businessConfig.social.instagramHandle}</p>
          </div>

          <a
            href={businessConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 px-6 py-3 min-h-[42px] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors text-xs font-medium whitespace-nowrap ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
            }`}
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>{t.cta.followInstagram}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map((tile, idx) => (
            <a
              key={idx}
              href={businessConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square overflow-hidden border border-[#E5E2DA] bg-[#FFFFFF]"
            >
              <LuxuryImage
                src={tile.src}
                alt={tile.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle="Mani Decor"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
