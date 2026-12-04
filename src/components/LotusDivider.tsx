import React from 'react';

interface LotusDividerProps {
  className?: string;
  tone?: 'light' | 'dark';
}

export const LotusDivider: React.FC<LotusDividerProps> = ({
  className = '',
  tone = 'light',
}) => {
  const lineColor = tone === 'dark' ? 'bg-[#B99A69]/45' : 'bg-[#B99A69]/55';
  const strokeMain = tone === 'dark' ? '#E7D5BC' : '#B99A69';
  const strokeAccent = tone === 'dark' ? '#D9A5A5' : '#D9A5A5';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 w-full ${className}`}
    >
      <span className={`h-px flex-1 ${lineColor}`} />
      <svg
        width="44"
        height="24"
        viewBox="0 0 44 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Delicate lotus transition motif */}
        <path
          d="M22 4C19.6 8.2 19.6 13.4 22 17.6C24.4 13.4 24.4 8.2 22 4Z"
          stroke={strokeMain}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M22 17.6C17.4 15.8 14.4 11.8 13.8 7.5C17.8 8.7 20.6 12.2 22 17.6Z"
          stroke={strokeMain}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M22 17.6C26.6 15.8 29.6 11.8 30.2 7.5C26.2 8.7 23.4 12.2 22 17.6Z"
          stroke={strokeMain}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M22 18.2C16.2 18.8 11.5 16.9 9 13.5C13.4 13.2 17.8 14.9 22 18.2Z"
          stroke={strokeAccent}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M22 18.2C27.8 18.8 32.5 16.9 35 13.5C30.6 13.2 26.2 14.9 22 18.2Z"
          stroke={strokeAccent}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="21" r="1.1" fill={strokeMain} />
      </svg>
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
};
