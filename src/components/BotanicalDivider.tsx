import React from 'react';

interface BotanicalDividerProps {
  className?: string;
}

export const BotanicalDivider: React.FC<BotanicalDividerProps> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 w-full ${className}`}
    >
      <span className="h-px flex-1 bg-[#D9A9A7]/55" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#71836A] shrink-0"
      >
        <path
          d="M18 17C18 11 18 6 18 3"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M18 12.5C14.2 12.2 11.4 9.8 10.5 6.8C13.7 7 16.5 9.1 18 12.5Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M18 10.5C21.8 10.2 24.6 7.8 25.5 4.8C22.3 5 19.5 7.1 18 10.5Z"
          stroke="#D9A9A7"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px flex-1 bg-[#D9A9A7]/55" />
    </div>
  );
};
