import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E7D5BC]/75 via-[#F7EFE7] to-[#EBCBCB]/75 text-[#B99A69] p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="26"
          viewBox="0 0 44 24"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-85"
        >
          <path
            d="M22 4C19.6 8.2 19.6 13.4 22 17.6C24.4 13.4 24.4 8.2 22 4Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M22 17.6C17.4 15.8 14.4 11.8 13.8 7.5C17.8 8.7 20.6 12.2 22 17.6Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M22 17.6C26.6 15.8 29.6 11.8 30.2 7.5C26.2 8.7 23.4 12.2 22 17.6Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-serif text-base text-[#49352E]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
