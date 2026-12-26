import React from 'react';

interface SchoolCrestProps {
  className?: string;
  size?: number;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({ className = '', size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#0E2E26" stroke="#C7A66A" strokeWidth="1.8" />
    <circle cx="32" cy="32" r="25" stroke="#C7A66A" strokeWidth="0.8" strokeOpacity="0.55" />
    {/* Open book motif symbolizing residential learning */}
    <path
      d="M17.5 39.5C21.5 37.2 26.8 37.5 32 40.5C37.2 37.5 42.5 37.2 46.5 39.5V27.5C42.5 25.2 37.2 25.5 32 28.5C26.8 25.5 21.5 25.2 17.5 27.5V39.5Z"
      stroke="#F8F7F2"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M32 28.5V40.5" stroke="#C7A66A" strokeWidth="1.3" />
    {/* Guiding lamp flame */}
    <path
      d="M32 14C32 14 27.5 19.2 27.5 22.3C27.5 24.8 29.5 26.5 32 26.5C34.5 26.5 36.5 24.8 36.5 22.3C36.5 19.2 32 14 32 14Z"
      fill="#C7A66A"
      fillOpacity="0.22"
      stroke="#C7A66A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="22.5" r="1.4" fill="#C7A66A" />
    {/* Base laurel rule */}
    <path d="M22 46.5H42" stroke="#C7A66A" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.8" />
    <circle cx="32" cy="49.5" r="1.2" fill="#C7A66A" />
  </svg>
);
