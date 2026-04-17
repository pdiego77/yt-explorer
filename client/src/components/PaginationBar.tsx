type Props = {
  pageIndex: number;
  hasPrev: boolean;
  hasNext: boolean;
  totalResults: number;
  onPrev: () => void;
  onNext: () => void;
};

export default function PaginationBar({ pageIndex, hasPrev, hasNext, totalResults, onPrev, onNext }: Props) {
  if (!hasPrev && !hasNext) return null;

  const pageNum = pageIndex + 1;
  const totalPages = Math.ceil(totalResults / 24);

  return (
    <div
      data-testid="pagination-bar"
      className="mt-8 flex items-center justify-center gap-3"
    >
      <button
        data-testid="button-prev-page"
        onClick={onPrev}
        disabled={!hasPrev}
        className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-offset)] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
        Precedente
      </button>

      <span className="rounded-lg bg-[var(--color-primary-highlight)] px-3 py-2 text-sm font-medium text-[var(--color-primary)]">
        Pag. {pageNum}{totalPages > 0 ? ` / ${totalPages}` : ""}
      </span>

      <button
        data-testid="button-next-page"
        onClick={onNext}
        disabled={!hasNext}
        className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-offset)] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        Successiva
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </div>
  );
}
