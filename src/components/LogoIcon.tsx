import React from 'react';

interface LogoIconProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LogoIcon: React.FC<LogoIconProps> = ({ className = '', size = 'md' }) => {
  const dimensions =
    size === 'sm'
      ? 'w-6 h-6 border'
      : size === 'lg'
      ? 'w-12 h-12 sm:w-14 sm:h-14 border-2'
      : 'w-9 h-9 sm:w-10 sm:h-10 border-2';

  return (
    <div className={`relative bg-ink text-paper overflow-hidden border-ink shadow-brutal select-none shrink-0 ${dimensions} ${className}`}>
      <img
        src="/logo.png"
        alt="MovieVault Logo"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
