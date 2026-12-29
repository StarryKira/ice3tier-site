// Pages runs this function only for the release badge. Keep the rest of the site static.
const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/release") return env.ASSETS.fetch(request);
    if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });

    const cacheKey = new URL("/api/release", url.origin).href;
    const cached = await caches.default.match(cacheKey);
    if (cached) return cached;

    try {
      const answer = await fetch("https://api.github.com/repos/fuqiuluo/ice3tier/releases/latest", {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "ice3tier-site" },
        signal: AbortSignal.timeout(5000),
      });
      if (answer.ok) {
        const { tag_name, published_at } = await answer.json();
        if (typeof tag_name === "string" && typeof published_at === "string") {
          const response = Response.json({ version: tag_name, day: published_at.slice(0, 10) }, {
            headers: { "Cache-Control": "public, max-age=3600" },
          });
          await caches.default.put(cacheKey, response.clone());
          return response;
        }
      }
    } catch {
      // The page has a direct link to the latest release when GitHub is unavailable.
    }
    return Response.json(null, { headers: { "Cache-Control": "public, max-age=60" } });
  },
};

export default worker;
