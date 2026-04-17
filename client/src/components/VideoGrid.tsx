type VideoItem = {
  videoId: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  position: number;
};

type Props = {
  videos: VideoItem[];
  onSelect: (video: VideoItem) => void;
};

function timeAgo(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return "Oggi";
  if (diffDays === 1) return "Ieri";
  if (diffDays < 7) return `${diffDays} giorni fa`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} sett. fa`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} mesi fa`;
  return `${Math.floor(diffDays / 365)} anni fa`;
}

export default function VideoGrid({ videos, onSelect }: Props) {
  return (
    <div
      data-testid="video-grid"
      className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {videos.map((video) => (
        <article
          key={video.videoId}
          data-testid={`card-video-${video.videoId}`}
          className="group cursor-pointer rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[var(--color-primary)] transition-all duration-200"
          onClick={() => onSelect(video)}
        >
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden bg-[var(--color-surface-offset)]">
            {video.thumbnail ? (
              <img
                src={video.thumbnail}
                alt={video.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[var(--color-text-faint)]">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 3l-4 4-4-4"/>
                </svg>
              </div>
            )}
            {/* Play overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all duration-200">
              <div className="scale-0 group-hover:scale-100 transition-transform duration-200 rounded-full bg-[var(--color-primary)] p-3 shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <polygon points="5,3 19,12 5,21"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3
              data-testid={`text-video-title-${video.videoId}`}
              className="line-clamp-2 text-sm font-semibold text-[var(--color-text)] leading-snug"
            >
              {video.title}
            </h3>
            {video.publishedAt && (
              <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">
                {timeAgo(video.publishedAt)}
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
