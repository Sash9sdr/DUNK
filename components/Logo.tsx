import React, { useState } from 'react';

interface LogoProps {
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ compact }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`font-display font-bold tracking-[0.18em] text-white select-none whitespace-nowrap shrink-0 transition-all duration-200 ${
          compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
        }`}
      >
        DUNK
      </span>
    );
  }

  return (
    <div className="select-none flex items-center shrink-0">
      <img
        src="https://s3.twcstorage.ru/85179b75-53e6e7d0-fc40-45c5-af31-5645db263308/logo%20(2).png"
        alt="DUNK"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-auto object-contain brightness-110 transition-all duration-200 ${
          compact ? 'h-5 sm:h-6' : 'h-6 sm:h-8'
        }`}
      />
    </div>
  );
};