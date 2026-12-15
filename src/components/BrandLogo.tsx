import { Shirt } from 'lucide-react';
import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  needleEyeFill?: string;
}

export function BrandLogo({
  className = 'h-12 w-auto',
  needleEyeFill = '#380B16',
}: BrandLogoProps) {
  return (
    <svg viewBox="0 0 180 68" className={className} role="img" aria-label="Raah by Richa logo">
      <path
        d="M56 54 C 12 62, 6 24, 28 12 C 42 4, 58 10, 62 20"
        fill="none"
        stroke="#D4AF63"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M58 54 C 82 58, 128 56, 152 46"
        fill="none"
        stroke="#D4AF63"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="154" cy="45" r="2.5" fill="#D4AF63" />
      <line
        x1="62"
        y1="12"
        x2="62"
        y2="52"
        stroke="#FFF8F7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="62"
        cy="17"
        rx="1.6"
        ry="3.5"
        fill={needleEyeFill}
        stroke="#FFF8F7"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="46"
        fill="#D4AF63"
        fontFamily="Playfair Display, serif"
        fontSize="30"
        fontWeight="600"
      >
        र
      </text>
      <text
        x="70"
        y="45"
        fill="#FFF8F7"
        fontFamily="Playfair Display, serif"
        fontSize="34"
        fontWeight="700"
      >
        ah
      </text>
      <text
        x="86"
        y="64"
        textAnchor="middle"
        fill="#D4AF63"
        fontFamily="Raleway, sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="4"
      >
        BY RICHA
      </text>
    </svg>
  );
}

interface BoutiqueImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function BoutiqueImage({
  src,
  alt,
  className = '',
  priority = false,
}: BoutiqueImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary-container via-maroon-deep to-light-primary text-gold p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shirt className="w-7 h-7 mb-1.5" aria-hidden="true" />
        <span className="font-headline text-label-md text-on-maroon-deep line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
