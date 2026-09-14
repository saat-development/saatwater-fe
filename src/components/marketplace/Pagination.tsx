import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav
      aria-label="Product pagination"
      className="mt-10 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={handlePrevious}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          border
          border-[#D9E8E5]
          bg-white
          text-[#405A56]
          transition-colors
          hover:border-[#33A897]
          hover:bg-[#F4FBF9]
          hover:text-[#247D72]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <ChevronLeft size={18} />
      </button>

      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[#33A897] text-white hover:bg-[#247D72]'
                  : 'border border-[#D9E8E5] bg-white text-[#405A56] hover:border-[#33A897] hover:bg-[#F4FBF9] hover:text-[#247D72]',
              ].join(' ')}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          border
          border-[#D9E8E5]
          bg-white
          text-[#405A56]
          transition-colors
          hover:border-[#33A897]
          hover:bg-[#F4FBF9]
          hover:text-[#247D72]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
