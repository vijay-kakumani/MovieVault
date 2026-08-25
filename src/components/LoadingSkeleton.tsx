import React from 'react';

export const MovieCardSkeleton: React.FC = () => {
  return (
    <div className="bg-paper-card border-2 border-ink shadow-brutal animate-pulse p-0 overflow-hidden flex flex-col justify-between">
      <div className="w-full aspect-[2/3] bg-paper-dark border-b-2 border-ink" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-ink/15 w-3/4" />
        <div className="h-3 bg-ink/10 w-1/2" />
        <div className="h-8 bg-ink/10 w-full mt-2" />
      </div>
    </div>
  );
};

export const MovieGridSkeleton: React.FC<{ count?: number }> = ({ count = 10 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const MovieHeroSkeleton: React.FC = () => {
  return (
    <div className="border-2 border-ink bg-paper p-6 sm:p-10 shadow-brutal animate-pulse space-y-6">
      <div className="h-4 bg-ink/10 w-1/4" />
      <div className="h-12 bg-ink/20 w-3/4" />
      <div className="h-4 bg-ink/15 w-1/2" />
      <div className="h-16 bg-paper-card border-2 border-ink w-full" />
    </div>
  );
};
