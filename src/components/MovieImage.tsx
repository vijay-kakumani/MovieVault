import React, { useState, useEffect } from 'react';
import { LogoIcon } from './LogoIcon';

interface MovieImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
}

export const MovieImage: React.FC<MovieImageProps> = ({
  src,
  alt = 'Movie Poster',
  className = 'w-full h-full object-cover',
}) => {
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    setError(false);
  }, [src]);

  const isValidUrl = Boolean(
    src &&
    src !== 'N/A' &&
    src.trim() !== '' &&
    !src.includes('placeholder.com')
  );

  if (!isValidUrl || error) {
    return (
      <div className="w-full h-full min-h-[160px] bg-paper-dark border border-ink/20 flex flex-col items-center justify-center p-4 text-center select-none">
        <LogoIcon size="sm" className="mb-2" />
        <span className="font-serif font-bold text-ink text-sm tracking-tight block">
          MOVIEVAULT
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-ink-muted mt-1 font-bold">
          POSTER UNAVAILABLE
        </span>
      </div>
    );
  }

  return (
    <img
      src={src!}
      alt={alt}
      loading="lazy"
      onError={() => setError(true)}
      className={className}
    />
  );
};
