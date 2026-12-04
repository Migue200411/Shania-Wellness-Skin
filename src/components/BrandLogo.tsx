import React, { useState } from 'react';
import { BRAND } from '../data/brand';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'hero';
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  onClick,
}) => {
  const [src, setSrc] = useState<string>(BRAND.logoTransparent);

  const sizeClass =
    variant === 'header'
      ? 'h-11 sm:h-12 w-auto object-contain'
      : variant === 'hero'
        ? 'h-24 sm:h-28 lg:h-32 w-auto object-contain'
        : 'h-20 sm:h-24 w-auto object-contain';

  const img = (
    <img
      src={src}
      alt={BRAND.name}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== BRAND.logoOriginal) {
          setSrc(BRAND.logoOriginal);
        }
      }}
      className={sizeClass}
    />
  );

  if (!onClick) {
    return <div className="inline-flex items-center shrink-0">{img}</div>;
  }

  return (
    <a
      href="/inicio"
      onClick={onClick}
      className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
      aria-label={BRAND.name}
    >
      {img}
    </a>
  );
};
