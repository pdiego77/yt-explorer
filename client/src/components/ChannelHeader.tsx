function formatNumber(n: string | undefined): string {
  if (!n) return "—";
  const num = parseInt(n, 10);
  if (isNaN(num)) return n;
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(".0", "") + "B";
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1).replace(".0", "") + "K";
  return num.toLocaleString("it-IT");
}

type ChannelInfo = {
  channelTitle: string;
  channelDescription: string;
  channelThumbnail: string;
  subscriberCount: string;
  videoCount: string;
  viewCount: string;
  customUrl: string;
  country: string;
  publishedAt: string;
};

type Props = {
  channel: ChannelInfo;
  totalResults?: number;
};

export default function ChannelHeader({ channel, totalResults }: Props) {
  const publishedYear = channel.publishedAt ? new Date(channel.publishedAt).getFullYear() : null;

  return (
    <div
      data-testid="channel-header"
      className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)]"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        {/* Avatar */}
        {channel.channelThumbnail ? (
          <img
            src={channel.channelThumbnail}
            alt={channel.channelTitle}
            data-testid="img-channel-avatar"
            className="h-16 w-16 shrink-0 rounded-full border-2 border-[var(--color-primary-highlight)] object-cover"
          />
        ) : (
          <div className="h-16 w-16 shrink-0 rounded-full bg-[var(--color-primary-highlight)] flex items-center justify-center text-2xl font-bold text-[var(--color-primary)]">
            {channel.channelTitle?.[0]?.toUpperCase() || "Y"}
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              data-testid="text-channel-title"
              style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700 }}
              className="text-[var(--color-text)] truncate"
            >
              {channel.channelTitle}
            </h2>
            {channel.customUrl && (
              <a
                href={`https://youtube.com/${channel.customUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--color-primary)] hover:underline"
              >
                {channel.customUrl}
              </a>
            )}
          </div>

          {/* Stats row */}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
            <Stat icon="users" label="Iscritti" value={formatNumber(channel.subscriberCount)} />
            <Stat icon="film" label="Video" value={formatNumber(channel.videoCount)} />
            <Stat icon="eye" label="Visualizzazioni" value={formatNumber(channel.viewCount)} />
            {publishedYear && <Stat icon="calendar" label="Attivo dal" value={String(publishedYear)} />}
            {channel.country && <Stat icon="globe" label="Paese" value={channel.country} />}
          </div>

          {/* Description */}
          {channel.channelDescription && (
            <p
              className="mt-2 line-clamp-2 text-xs text-[var(--color-text-muted)]"
              style={{ maxWidth: "60ch" }}
            >
              {channel.channelDescription}
            </p>
          )}
        </div>

        {/* Total videos badge */}
        {totalResults !== undefined && (
          <div className="shrink-0 rounded-xl bg-[var(--color-primary-highlight)] px-3 py-2 text-center">
            <div
              style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-lg)" }}
              className="text-[var(--color-primary)]"
            >
              {totalResults.toLocaleString("it-IT")}
            </div>
            <div className="text-[10px] font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
              video totali
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: string; label: string; value: string }) {
  const icons: Record<string, JSX.Element> = {
    users: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    film: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 3l-4 4-4-4"/></svg>,
    eye: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    calendar: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    globe: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  };
  return (
    <span className="flex items-center gap-1">
      {icons[icon]}
      <span className="font-medium text-[var(--color-text)]">{value}</span>
      <span>{label}</span>
    </span>
  );
}
