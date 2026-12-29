import { cacheLife } from "next/cache";
import { latestRelease as fetchRelease } from "./release-data";

export async function latestRelease() {
  "use cache";
  const release = await fetchRelease();
  if (release) cacheLife("hours");
  else cacheLife("minutes");
  return release;
}
