import { Section } from "@/components/Section";

const FEATURES = [
  ["直连与自建中继", "即使两端都在运营商级 NAT（CGNAT）后，节点也会尝试 UDP 打洞。无法直连时走自建中继，UDP 受阻时可用 TCP 连接中继。"],
  ["自动选路", "默认优先直连。开启「延迟优先」后，节点会根据延迟、抖动和丢包率选择路径。诊断报告可逐条对比双向吞吐。"],
  ["端到端加密", "每对节点之间只有一条加密的 QUIC 连接。直连与中继之间切换时，已有连接无需重建。中继无法读取传输内容。"],
];

export function Features() {
  return (
    <Section id="features" title="网络特性">
      <dl className="mt-8 grid gap-x-12 gap-y-7 md:mt-10 md:grid-cols-3">
        {FEATURES.map(([title, description]) => (
          <div key={title}>
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="mt-1.5 text-pretty text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
