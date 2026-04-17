import type { Express } from "express";
import type { Server } from "http";

const YT_API_BASE = "https://www.googleapis.com/youtube/v3";

export function registerRoutes(httpServer: Server, app: Express) {
  // Proxy: GET /api/channel?channelId=...&apiKey=...
  // Returns: { playlistId, channelTitle, channelThumbnail, subscriberCount, videoCount }
  app.get("/api/channel", async (req, res) => {
    const { channelId, apiKey } = req.query as Record<string, string>;

    if (!channelId || !apiKey) {
      return res.status(400).json({ error: "channelId e apiKey sono obbligatori." });
    }

    try {
      const url = `${YT_API_BASE}/channels?part=snippet,contentDetails,statistics&id=${encodeURIComponent(channelId)}&key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url);
      const data = await response.json() as any;

      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }

      if (!data.items || data.items.length === 0) {
        return res.status(404).json({ error: "Canale non trovato. Verifica il Channel ID." });
      }

      const channel = data.items[0];
      const playlistId = channel.contentDetails?.relatedPlaylists?.uploads;

      return res.json({
        playlistId,
        channelTitle: channel.snippet?.title,
        channelDescription: channel.snippet?.description,
        channelThumbnail: channel.snippet?.thumbnails?.medium?.url || channel.snippet?.thumbnails?.default?.url,
        subscriberCount: channel.statistics?.subscriberCount,
        videoCount: channel.statistics?.videoCount,
        viewCount: channel.statistics?.viewCount,
        customUrl: channel.snippet?.customUrl,
        country: channel.snippet?.country,
        publishedAt: channel.snippet?.publishedAt,
      });
    } catch (err: any) {
      return res.status(500).json({ error: "Errore di rete durante la chiamata a YouTube API." });
    }
  });

  // Proxy: GET /api/videos?playlistId=...&apiKey=...&pageToken=...&maxResults=...
  // Returns: { items, nextPageToken, prevPageToken, totalResults }
  app.get("/api/videos", async (req, res) => {
    const { playlistId, apiKey, pageToken, maxResults } = req.query as Record<string, string>;

    if (!playlistId || !apiKey) {
      return res.status(400).json({ error: "playlistId e apiKey sono obbligatori." });
    }

    try {
      let url = `${YT_API_BASE}/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(playlistId)}&maxResults=${maxResults || 24}&key=${encodeURIComponent(apiKey)}`;
      if (pageToken) url += `&pageToken=${encodeURIComponent(pageToken)}`;

      const response = await fetch(url);
      const data = await response.json() as any;

      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }

      const items = (data.items || []).map((item: any) => ({
        videoId: item.contentDetails?.videoId,
        title: item.snippet?.title,
        description: item.snippet?.description,
        publishedAt: item.snippet?.publishedAt,
        thumbnail:
          item.snippet?.thumbnails?.maxres?.url ||
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url,
        position: item.snippet?.position,
      }));

      return res.json({
        items,
        nextPageToken: data.nextPageToken || null,
        prevPageToken: data.prevPageToken || null,
        totalResults: data.pageInfo?.totalResults || 0,
      });
    } catch (err: any) {
      return res.status(500).json({ error: "Errore di rete durante la chiamata a YouTube API." });
    }
  });

  return httpServer;
}
