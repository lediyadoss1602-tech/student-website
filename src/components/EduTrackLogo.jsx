import React from 'react';

export default function EduTrackLogo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={light ? '#2563EB' : '#172B4D'}
        />
        <path
          d="M18 8.5L7.5 13.75L18 19L28.5 13.75L18 8.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M11.5 17.5V23.25C11.5 25.05 14.41 26.75 18 26.75C21.59 26.75 24.5 25.05 24.5 23.25V17.5L18 20.75L11.5 17.5Z"
          fill={light ? '#DBEAFE' : '#2563EB'}
        />
        <circle cx="27.5" cy="19.5" r="2.2" fill="#F59E0B" />
        <path
          d="M27.5 14.2V19.5"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#172B4D]'
        }`}
      >
        Edu<span className={light ? 'text-[#F59E0B]' : 'text-[#2563EB]'}>Track</span>
      </span>
    </span>
  );
}
