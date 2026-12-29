// Snapshot of ice3tier/bench/cgnat. Keep the measured version independent of the latest release.
import run from "../public/benchmarks/relay-2026-12-28.json";

export const dataUrl = "/benchmarks/relay-2026-12-28.json";
export const version = run.version;
export const date = run.start.slice(0, 10);
export const relay = run.summary.relay;
export const direct = run.summary.direct;
export const retest = run.direct_retest.summary;
export const rounds = run.rounds.filter((entry) => entry.mode === "relay");
