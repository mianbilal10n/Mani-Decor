import React, { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  priority = false,
  fallbackTitle = 'Mani Decor',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F4EF] via-[#FAF8F3] to-[#EFECE4] border border-[#E5E2DA] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B8963E]"
        >
          <path
            d="M18 3L21.5 14.5L33 18L21.5 21.5L18 33L14.5 21.5L3 18L14.5 14.5L18 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#0A0A0A]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
};
