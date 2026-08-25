import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between border-2 border-ink bg-paper-card p-4 shadow-brutal select-none my-8 font-mono text-xs gap-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="w-full sm:w-auto flex items-center justify-center gap-1.5 border-2 border-ink bg-paper px-5 py-2.5 font-bold uppercase tracking-wider shadow-brutal-sm hover:bg-ink hover:text-paper disabled:opacity-40 disabled:hover:bg-paper disabled:hover:text-ink transition-all cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>PREVIOUS</span>
      </button>

      <span className="font-bold text-ink tracking-widest uppercase">
        PAGE {currentPage} OF {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="w-full sm:w-auto flex items-center justify-center gap-1.5 border-2 border-ink bg-paper px-5 py-2.5 font-bold uppercase tracking-wider shadow-brutal-sm hover:bg-ink hover:text-paper disabled:opacity-40 disabled:hover:bg-paper disabled:hover:text-ink transition-all cursor-pointer disabled:cursor-not-allowed"
      >
        <span>NEXT</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
