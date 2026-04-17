import { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import SearchForm from "@/components/SearchForm";
import ChannelHeader from "@/components/ChannelHeader";
import VideoGrid from "@/components/VideoGrid";
import VideoModal from "@/components/VideoModal";
import PaginationBar from "@/components/PaginationBar";
import Logo from "@/components/Logo";

type ChannelInfo = {
  playlistId: string;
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

type VideoItem = {
  videoId: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  position: number;
};

type VideoResponse = {
  items: VideoItem[];
  nextPageToken: string | null;
  prevPageToken: string | null;
  totalResults: number;
};

export default function Home() {
  const { toast } = useToast();

  // Form state
  const [channelId, setChannelId] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [submittedChannelId, setSubmittedChannelId] = useState("");
  const [submittedApiKey, setSubmittedApiKey] = useState("");

  // Pagination
  const [pageTokenStack, setPageTokenStack] = useState<string[]>([]); // stack of prev tokens
  const [currentPageToken, setCurrentPageToken] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);

  // Modal
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  // Dark mode
  const [dark, setDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  const toggleDark = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
      return next;
    });
  };

  // Set initial theme
  useState(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  });

  // --- Channel query ---
  const {
    data: channel,
    isFetching: channelLoading,
    error: channelError,
    refetch: refetchChannel,
  } = useQuery<ChannelInfo>({
    queryKey: ["/api/channel", submittedChannelId, submittedApiKey],
    queryFn: async () => {
      if (!submittedChannelId || !submittedApiKey) throw new Error("no-query");
      const res = await apiRequest(
        "GET",
        `/api/channel?channelId=${encodeURIComponent(submittedChannelId)}&apiKey=${encodeURIComponent(submittedApiKey)}`
      );
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Errore nel recupero del canale.");
      }
      return res.json();
    },
    enabled: !!submittedChannelId && !!submittedApiKey,
    retry: false,
  });

  // --- Video query ---
  const {
    data: videoData,
    isFetching: videosLoading,
    error: videosError,
  } = useQuery<VideoResponse>({
    queryKey: ["/api/videos", channel?.playlistId, submittedApiKey, currentPageToken],
    queryFn: async () => {
      const params = new URLSearchParams({
        playlistId: channel!.playlistId,
        apiKey: submittedApiKey,
        maxResults: "24",
      });
      if (currentPageToken) params.set("pageToken", currentPageToken);
      const res = await apiRequest("GET", `/api/videos?${params}`);
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Errore nel recupero dei video.");
      }
      return res.json();
    },
    enabled: !!channel?.playlistId && !!submittedApiKey,
    retry: false,
  });

  const handleSearch = useCallback(
    (cid: string, key: string) => {
      if (!cid.trim() || !key.trim()) {
        toast({ title: "Campi obbligatori", description: "Inserisci sia il Channel ID che l'API Key.", variant: "destructive" });
        return;
      }
      setSubmittedChannelId(cid.trim());
      setSubmittedApiKey(key.trim());
      setCurrentPageToken(null);
      setPageTokenStack([]);
      setPageIndex(0);
      setSelectedVideo(null);
    },
    [toast]
  );

  const handleNextPage = () => {
    if (!videoData?.nextPageToken) return;
    setPageTokenStack((s) => [...s, currentPageToken ?? ""]);
    setCurrentPageToken(videoData.nextPageToken);
    setPageIndex((i) => i + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevPage = () => {
    if (pageIndex === 0) return;
    const prev = pageTokenStack[pageTokenStack.length - 1] || null;
    setPageTokenStack((s) => s.slice(0, -1));
    setCurrentPageToken(prev);
    setPageIndex((i) => i - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLoading = channelLoading || videosLoading;
  const error = channelError || videosError;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3">
          <Logo />
          <button
            data-testid="button-theme-toggle"
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface-offset)] hover:text-[var(--color-text)] transition-all"
          >
            {dark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-8">
        {/* Search Form */}
        <SearchForm
          channelId={channelId}
          apiKey={apiKey}
          onChannelIdChange={setChannelId}
          onApiKeyChange={setApiKey}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {/* Error state */}
        {error && !isLoading && (
          <div
            data-testid="status-error"
            className="mt-6 rounded-xl border border-[var(--color-error)] bg-[var(--color-error-highlight)] px-5 py-4 text-[var(--color-error)] text-sm"
          >
            <strong>Errore:</strong> {(error as Error).message}
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && (
          <div className="mt-8 space-y-6" data-testid="status-loading">
            <div className="h-28 animate-pulse rounded-2xl bg-[var(--color-surface-offset)]" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-video animate-pulse rounded-xl bg-[var(--color-surface-offset)]" />
              ))}
            </div>
          </div>
        )}

        {/* Channel header */}
        {channel && !isLoading && !channelError && (
          <ChannelHeader channel={channel} totalResults={videoData?.totalResults} />
        )}

        {/* Video grid */}
        {videoData && !videosLoading && !videosError && channel && (
          <>
            <VideoGrid
              videos={videoData.items}
              onSelect={setSelectedVideo}
            />
            <PaginationBar
              pageIndex={pageIndex}
              hasPrev={pageIndex > 0}
              hasNext={!!videoData.nextPageToken}
              totalResults={videoData.totalResults}
              onPrev={handlePrevPage}
              onNext={handleNextPage}
            />
          </>
        )}

        {/* Empty state when searched but no videos */}
        {!isLoading && channel && videoData && videoData.items.length === 0 && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center text-[var(--color-text-muted)]">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 3l-4 4-4-4"/>
            </svg>
            <p className="text-sm">Nessun video trovato in questa playlist.</p>
          </div>
        )}
      </main>

      {/* Video modal */}
      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </div>
  );
}
