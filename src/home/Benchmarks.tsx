import Link from "next/link";
import { date, relay, retest, version } from "@/benchmarks";

const metrics = [
  ["移动 → 电信", "上传 · Mbps", retest.up.median_steady_mbps, relay.up.median_steady_mbps, retest.up.steady_verified],
  ["电信 → 移动", "下载 · Mbps", retest.down.median_steady_mbps, relay.down.median_steady_mbps, retest.down.steady_verified],
  ["往返延迟", "RTT · ms", retest.rtt_median_ms, relay.rtt_median_ms, retest.ping_successes],
] as const;

const downloadGain = Math.round((relay.down.median_steady_mbps / retest.down.median_steady_mbps - 1) * 100);
const valueStyle = "text-[clamp(1.375rem,6.4vw,2.25rem)] font-medium tracking-tight text-foreground";

function Route({ viaRelay = false }: { viaRelay?: boolean }) {
  return (
    <svg aria-hidden="true" className="mx-auto mb-2 w-16 sm:w-28" viewBox="0 0 112 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="22" height="15" rx="2" />
      <path d="M4 20l-3 3h28l-3-3M13 20h4" />
      <path d="M33 14h53" strokeDasharray="2 4" />
      {viaRelay && (
        <g>
          <rect className="fill-accent" x="48" y="5" width="22" height="18" rx="3" />
          <path d="M53 12h12l-3-3m3 7H53l3 3" />
        </g>
      )}
      <rect x="90" y="2" width="20" height="24" rx="3" />
      <path d="M95 7v10m5-10v10m5-10v10M95 21h.1m5 0h.1m5 0h.1" />
    </svg>
  );
}

export function Benchmarks() {
  return (
    <section id="benchmarks" aria-labelledby="benchmark-title" className="wrap mt-24 grid gap-x-12 gap-y-6 lg:mt-32 lg:grid-cols-[1fr_1.85fr] lg:items-center">
      <div>
        <h2 id="benchmark-title" className="font-title text-[2rem] leading-tight md:text-[2.75rem]">跨网实测</h2>
        <p className="mt-5 text-pretty text-muted-foreground max-[350px]:text-sm">
          用移动网络访问电信 NAS，直连延迟更低。
          <span className="block">经联通中继，下载反而快了约 <strong className="font-semibold text-foreground">{downloadGain}%</strong>。</span>
        </p>
        <Link href="/benchmarks" className="link mt-5 inline-block font-medium">
          查看完整测试报告<span aria-hidden="true"> →</span>
        </Link>
      </div>
      <figure className="rounded-2xl bg-accent px-4 py-6 text-accent-foreground sm:px-8 sm:py-8 md:rounded-3xl xl:px-10">
        <table className="w-full table-fixed text-center text-[.8125rem] leading-snug tabular-nums sm:text-base">
          <caption className="sr-only">Mac 通过移动网络访问电信 NAS，直连与联通 UDP 中继的速度和延迟对比</caption>
          <thead>
            <tr>
              <th scope="col" className="pb-4 text-left align-bottom text-xs font-normal sm:text-sm">
                <span className="sr-only">测试指标</span>
                <span className="block">{version}</span>
                <time dateTime={date}>{date}</time>
              </th>
              <th scope="col" className="pb-4 font-medium"><Route />直连</th>
              <th scope="col" className="pb-4 font-medium"><Route viaRelay />联通中继</th>
            </tr>
          </thead>
          <tbody className="border-b border-accent-foreground/20">
            {metrics.map(([label, unit, directValue, relayValue, samples]) => (
              <tr key={label} className="border-t border-accent-foreground/20">
                <th scope="row" className="py-3 text-left font-medium sm:py-4">
                  {label}
                  <span className="mt-0.5 block text-xs font-normal sm:text-sm">{unit}</span>
                </th>
                <td className={valueStyle}>
                  <span className="relative">
                    {directValue.toFixed(2)}
                    {samples === 1 && <sup className="absolute top-0 left-full ml-0.5 text-sm text-accent-foreground sm:top-1" aria-label="仅测一次">*</sup>}
                  </span>
                </td>
                <td className={valueStyle}>{relayValue.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className="mt-4 text-pretty text-xs leading-relaxed">
          * 直连中断后换端口重连，上传仅测 {retest.up.steady_verified} 次。其余速率取 {relay.up.steady_verified} 次测量的中位数，延迟取 {relay.ping_successes} 次 ping 的中位数。
        </figcaption>
      </figure>
    </section>
  );
}
