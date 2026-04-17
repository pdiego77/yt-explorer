import { useEffect } from "react";

type VideoItem = {
  videoId: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  position: number;
};

type Props = {
  video: VideoItem;
  onClose: () => void;
};

export default function VideoModal({ video, onClose }: Props) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      data-testid="modal-video"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-lg)] overflow-hidden">
        {/* Close button */}
        <button
          data-testid="button-close-modal"
          onClick={onClose}
          aria-label="Chiudi"
          className="absolute right-3 top-3 z-20 rounded-lg p-1.5 bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* YouTube embed */}
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Video info */}
        <div className="p-4 space-y-3">
          <h2
            style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-lg)" }}
            className="text-[var(--color-text)]"
          >
            {video.title}
          </h2>

          {/* Actions row */}
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-watch-youtube"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21"/></svg>
              Guarda su YouTube
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(`https://www.youtube.com/watch?v=${video.videoId}`)}
              data-testid="button-copy-link"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-offset)] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              Copia link
            </button>
          </div>

          {/* Description */}
          {video.description && (
            <p className="text-xs text-[var(--color-text-muted)] line-clamp-3 leading-relaxed">
              {video.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
