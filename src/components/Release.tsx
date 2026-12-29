"use client";

import { useEffect, useState } from "react";
import { changelog, releases } from "@/links";

type Release = { version: string; day: string };

export function ReleaseInfo({ initial, compact = false }: { initial: Release | null; compact?: boolean }) {
  const [release, setRelease] = useState(initial);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PAGES_EXPORT !== "1") return;
    const controller = new AbortController();
    fetch("/api/release", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (typeof data?.version === "string" && typeof data?.day === "string") setRelease(data);
      })
      .catch(() => { /* Keep the build-time version when offline. */ });
    return () => controller.abort();
  }, []);

  if (compact && !release) return null;
  return (
    <span className={compact ? "block whitespace-nowrap sm:inline" : undefined}>
      {compact && <span className="max-sm:hidden"> · </span>}
      {release ? <>{release.version}{!compact && ` · ${release.day} 发布`}</> : <a href={releases} className="link">最新版本</a>}
      {" · "}<a href={changelog} className="link">更新日志</a>
    </span>
  );
}
