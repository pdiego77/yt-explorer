import { useState } from "react";

type Props = {
  channelId: string;
  apiKey: string;
  onChannelIdChange: (v: string) => void;
  onApiKeyChange: (v: string) => void;
  onSearch: (channelId: string, apiKey: string) => void;
  isLoading: boolean;
};

export default function SearchForm({ channelId, apiKey, onChannelIdChange, onApiKeyChange, onSearch, isLoading }: Props) {
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(channelId, apiKey);
  };

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <h1
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, letterSpacing: "-0.02em" }}
          className="text-[var(--color-text)]"
        >
          Esplora qualsiasi canale YouTube
        </h1>
        <p className="mt-2 text-[var(--color-text-muted)]" style={{ fontSize: "var(--text-sm)" }}>
          Inserisci il Channel ID e la tua YouTube Data API v3 key per sfogliare tutti i video caricati.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-md)] space-y-4"
        data-testid="form-search"
      >
        {/* Channel ID */}
        <div className="space-y-1.5">
          <label htmlFor="channelId" className="block text-sm font-medium text-[var(--color-text)]">
            Channel ID
          </label>
          <input
            id="channelId"
            data-testid="input-channelId"
            type="text"
            placeholder="es. UCxxxxxxxxxxxxxxxxxxxxxx"
            value={channelId}
            onChange={(e) => onChannelIdChange(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder-[var(--color-text-faint)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-highlight)] transition-all"
          />
          <p className="text-xs text-[var(--color-text-muted)]">
            Trovi il Channel ID in YouTube Studio → Impostazioni → Canale → Informazioni canale avanzate.
          </p>
        </div>

        {/* API Key */}
        <div className="space-y-1.5">
          <label htmlFor="apiKey" className="block text-sm font-medium text-[var(--color-text)]">
            YouTube Data API v3 Key
          </label>
          <div className="relative">
            <input
              id="apiKey"
              data-testid="input-apiKey"
              type={showKey ? "text" : "password"}
              placeholder="Incolla la tua API key (AIza...)"
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 pr-10 text-sm text-[var(--color-text)] placeholder-[var(--color-text-faint)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-highlight)] transition-all"
            />
            <button
              type="button"
              data-testid="button-toggle-key-visibility"
              onClick={() => setShowKey((s) => !s)}
              aria-label={showKey ? "Nascondi API key" : "Mostra API key"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              {showKey ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">
            Ottieni la tua key gratuita su{" "}
            <a
              href="https://console.cloud.google.com/apis/library/youtube.googleapis.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] hover:underline"
            >
              Google Cloud Console
            </a>
            . L'API key non viene mai salvata sul server.
          </p>
        </div>

        <button
          type="submit"
          data-testid="button-search"
          disabled={isLoading}
          className="w-full rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Caricamento...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              Esplora canale
            </>
          )}
        </button>
      </form>
    </section>
  );
}
