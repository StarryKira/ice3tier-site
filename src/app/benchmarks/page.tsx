import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { dataUrl, date, direct, relay, retest, rounds, version } from "@/benchmarks";

export const metadata: Metadata = {
  title: "网络测试报告",
  description: "移动、电信与联通三条线路的双向实测，附五轮 UDP 中继吞吐数据，以及双层 NAT、UDP 限速和丢包的隔离实验。",
};

// The two other field runs and lab trials are from bench/cgnat in the ice3tier repo.
// Keep the virtual-adapter TCP measurements separate from the field QUIC streams.
const directTests = [
  ["移动 → 联通", "22.72", "33.33", "12.90"],
  ["联通 → 电信", "66.91", "46.95", "12.40"],
  ["移动 → 电信", "0.14", "7.40", "40.21"],
];

const labTests = [
  ["公网对照", "UDP 直连", "90.817"],
  ["双层 NAT 保留端口", "UDP 直连", "90.862"],
  ["一端外层对称映射", "UDP 中继", "34.095"],
  ["两端外层对称映射", "UDP 中继", "34.221"],
  ["UDP 上行限至 10 Mbps", "UDP 直连", "9.064"],
  ["UDP 随机丢包 1%", "UDP 直连", "7.648"],
  ["两端阻断 UDP", "TCP 中继", "26.187"],
];

function Results({ caption, columns, rows }: {
  caption: string;
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-right text-[.8125rem] text-foreground tabular-nums sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-y text-xs text-muted-foreground sm:text-sm">
            {columns.map((name) => <th key={name} scope="col" className="py-3 pl-2 font-medium first:pl-0 first:text-left">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], i) => (
            <tr key={i} className="border-b">
              <th scope="row" className="py-3 text-left font-medium">{name}</th>
              {cells.map((value, j) => <td className="py-3 pl-2 whitespace-nowrap" key={j}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const maxThroughput = Math.max(...rounds.flatMap(({ up, down }) => [up?.mbps ?? 0, down?.mbps ?? 0]));

function Rate({ value }: { value?: number }) {
  if (value === undefined) return <>—</>;
  return (
    <span className="flex items-center justify-end gap-2">
      <span aria-hidden="true" className="h-2 w-1/2 rounded-sm bg-muted max-sm:hidden">
        <span className="block h-full rounded-sm bg-ice" style={{ width: `${value / maxThroughput * 100}%` }} />
      </span>
      <span className="min-w-[5ch]">{value.toFixed(2)}</span>
    </span>
  );
}

const heading = "mb-4 mt-14 text-2xl font-semibold text-foreground";
const paths = [direct, retest, relay];

export default function BenchmarksPage() {
  return (
    <article className="wrap max-w-200 pt-10 md:pt-16">
      <Link href="/#benchmarks" className="link text-sm">← 返回首页实测</Link>
      <h1 className="mt-6 font-title text-[2.25rem] leading-tight tracking-[-.01em] md:text-[3.5rem]">网络测试报告</h1>
      <p className="mt-4 text-muted-foreground">ice3tier {version} · <time dateTime={date}>{date}</time> · 北京时间</p>
      <p className="mt-6 text-pretty md:text-lg">
        移动与电信之间的直连一度中断，两端通过联通中继完成了五轮双向传输。直连恢复后，往返延迟中位数比中继低约 8 ms。
      </p>

      <section className="text-muted-foreground">
        <h2 className={heading}>直连与联通中继</h2>
        <p>
          Mac 接入中国移动，飞牛 NAS 接入中国电信，承担中继的 Windows 电脑接入中国联通。两台电脑使用 Wi-Fi，NAS 使用有线网络。
          12:34 至 12:36，Mac 与 NAS 交替测试直连和单跳 UDP 中继。两种路径各尝试五轮，测试时未启用自动切换。
        </p>
        <p className="mt-3">下表对比加密 QUIC 单流的稳态吞吐（Mbps）和应用层 ping 的往返延迟（ms）。</p>
        <Results
          caption="移动与电信之间的双向吞吐、ping 成功次数和往返延迟"
          columns={["测试指标", "首次直连", "再次直连", "联通中继"]}
          rows={[
            ["移动 → 电信", "—", <span key="up">{retest.up.median_steady_mbps.toFixed(2)}<sup>*</sup></span>, relay.up.median_steady_mbps.toFixed(2)],
            ["电信 → 移动", "—", retest.down.median_steady_mbps.toFixed(2), relay.down.median_steady_mbps.toFixed(2)],
            ["ping 成功", ...paths.map((sample) => `${sample.ping_successes}/${sample.ping_attempts}`)],
            ["RTT 中位数", ...paths.map((sample) => sample.rtt_median_ms.toFixed(2))],
            ["RTT P95", ...paths.map((sample) => sample.rtt_p95_ms.toFixed(2))],
          ]}
        />
        <p className="-mt-3 mb-5 text-sm">
          * 再次直连后仅上传一次，其余速率取五次测量的中位数。「—」表示没有稳态数据。延迟仅统计收到应答的 ping。
        </p>
        <p>
          首次直连上传耗时 5.03 秒，NAS 只收到 56,035 字节，全程吞吐为 0.089 Mbps，未进入稳态。
          上传后直连路径消失，下载未能开始。后四轮各发出 5 次 ping，均未收到应答。
        </p>
        <p className="mt-3">
          12:37 至 12:38，关闭中继后，两端更换 UDP 端口并重新直连。先从 NAS 下载五次，再上传一次。端口、测试顺序和时间均有变化，无法单独判断直连恢复的原因。
        </p>
        <h3 className="mt-8 text-lg font-semibold text-foreground">经联通中继的双向吞吐</h3>
        <p className="mt-2">下表为接收端每轮的稳态吞吐，单位为 Mbps。十次传输中有九次传满 20 MB，第三轮上传在 5 秒内传输了 17.09 MB。</p>
        <Results
          caption="五轮加密 QUIC 中继吞吐（Mbps）"
          columns={["轮次", "移动 → 电信", "电信 → 移动"]}
          rows={[
            ...rounds.map(({ round, up, down }) => [round, <Rate key="up" value={up?.mbps} />, <Rate key="down" value={down?.mbps} />]),
            ["中位数", <strong key="up">{relay.up.median_steady_mbps.toFixed(2)}</strong>, <strong key="down">{relay.down.median_steady_mbps.toFixed(2)}</strong>],
          ]}
        />
        <p className="mt-5"><a href={dataUrl} download className="link">下载直连与中继的脱敏数据（JSON）</a></p>
      </section>

      <section className="text-muted-foreground">
        <h2 className={heading}>三条线路的直连表现</h2>
        <p>当天 02:35 至 03:48，三台设备两两直连。表中吞吐为各方向五次有效测量的中位数，单位为 Mbps。箭头表示正向。</p>
        <Results
          caption="凌晨分时测量的直连吞吐（Mbps）和往返延迟（毫秒）"
          columns={["线路", "正向", "反向", "RTT 中位数"]}
          rows={directTests.map(([path, up, down, rtt]) => [path, up, down, `${rtt} ms`])}
        />
        <p>
          从移动发往电信时，有一轮传输中断，重连后又测了一轮。这个方向的收包间隔很不均匀，若按每次完整的 5 秒折算，并计入中断的一轮，六次吞吐中位数只有 0.057 Mbps。
          另用普通 UDP 数据报对照，九次测试的丢包率在 54.70% 到 60.72% 之间。
        </p>
        <details className="mt-5 text-[.9375rem]">
          <summary className="w-fit font-medium text-foreground">实测方法与限制</summary>
          <div className="mt-3 space-y-3">
            <p>每个方向传输最多 20 MB 或 5 秒。接收端预热至 5 MB 或 1.25 秒，以先达到的条件为准。凌晨测试优先取稳态值，缺少稳态段时按首尾收包间隔计算。中午的对照仅将路径核验通过且有稳态段的结果计入稳态中位数。</p>
            <p>每轮最多发 20 次应用层 ping，单次限时 2 秒。中午测试时，前 5 次均失败就停止该轮。RTT 只计成功的应答，应用层全部应答也可能存在 UDP 丢包。</p>
            <p>每家运营商只测一条线路，未核实网关的 WAN 地址类型。实测无法确认 CGNAT 或运营商的 UDP 限速策略。吞吐测量不经过虚拟网卡，不能直接推算文件复制速度。</p>
          </div>
        </details>
      </section>

      <section id="lab" className="text-muted-foreground">
        <h2 className={heading}>CGNAT 与 UDP QoS 模拟</h2>
        <p>
          本地隔离实验用双层 NAT 模拟运营商级 NAT 的映射与过滤行为。两端带宽上限各为 100 Mbps，基础往返延迟为 40 ms。每个场景重建网络三次，取虚拟网卡上单条 TCP 流的接收吞吐中位数。与上面的真实线路测试口径不同。
        </p>
        <Results
          caption="隔离实验的实际路径和虚拟网卡 TCP 吞吐（Mbps）"
          columns={["模拟条件", "实际路径", "吞吐 (Mbps)"]}
          rows={labTests}
        />
        <p>一端或两端使用对称映射时，每次实验都走了 UDP 中继。仅限速或加入随机丢包时仍走 UDP 直连，两端完全阻断 UDP 时才改用 TCP 中继。</p>
      </section>
    </article>
  );
}
