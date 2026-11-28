import React, { useState } from 'react';
import { IMAGES } from '../data/initialData';

interface MonogramLogoProps {
  className?: string;
  alt?: string;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  className = 'w-8 h-8 object-contain',
  alt = 'EliXR Monogram Logo',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        viewBox="0 0 64 64"
        className={className}
        aria-label={alt}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 48C22 48 28 38 33 29C38 20 44 14 50 16C54 17.5 52 24 44 31C36 38 28 48 20 48C14 48 12 43 15 39C18 35 23 37 22 41"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="text-primary"
        />
        <path
          d="M22 18C26 14 33 16 36 26C39 36 42 46 49 44"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="text-primary-container"
        />
      </svg>
    );
  }

  return (
    <img
      src={IMAGES.logo}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={className}
    />
  );
};
