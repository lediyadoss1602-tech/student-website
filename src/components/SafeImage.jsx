import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'EduTrack Educational Illustration',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FB] via-[#E8EFFA] to-[#DCE7F7] p-8 text-center ${className}`}
      >
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#172B4D] text-white">
          <BookOpen className="h-7 w-7 text-[#F59E0B]" />
        </div>
        <p className="font-display text-sm font-semibold text-[#172B4D]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
