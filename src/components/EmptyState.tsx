import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Search, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  actionLink?: string;
  icon?: 'film' | 'search';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText = 'EXPLORE ARCHIVE',
  actionLink = '/discover',
  icon = 'film',
}) => {
  return (
    <div className="border-2 border-ink bg-paper-card p-8 sm:p-14 text-center shadow-brutal my-8 select-none max-w-2xl mx-auto">
      <div className="w-14 h-14 bg-ink text-paper border-2 border-ink shadow-brutal flex items-center justify-center mx-auto mb-6">
        {icon === 'search' ? <Search className="w-7 h-7" /> : <Film className="w-7 h-7" />}
      </div>

      <h3 className="font-serif text-3xl font-extrabold text-ink mb-3 tracking-tight">
        {title}
      </h3>

      <p className="font-mono text-xs sm:text-sm text-ink-muted uppercase tracking-wider mb-8 max-w-md mx-auto leading-relaxed">
        {description}
      </p>

      {actionLink && (
        <Link
          to={actionLink}
          className="inline-flex items-center gap-2 border-2 border-ink bg-ink text-paper px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal hover:bg-accent-yellow hover:text-ink hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
};
