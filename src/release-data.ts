/** Pre-render the badge even when a visitor has JavaScript disabled. */
export async function latestRelease(): Promise<{ version: string; day: string } | null> {
  try {
    const answer = await fetch("https://api.github.com/repos/fuqiuluo/ice3tier/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (answer.ok) {
      const { tag_name, published_at } = await answer.json();
      return { version: tag_name, day: published_at.slice(0, 10) };
    }
  } catch {
    // A GitHub outage should not prevent the site from building.
  }
  return null;
}
