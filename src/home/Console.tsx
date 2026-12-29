import { Section } from "@/components/Section";
import { Shot } from "@/components/Shot";
import { Zoom } from "@/components/Zoom";
import { docs } from "@/links";
import nodesLight from "@/shots/nodes-light.webp";
import nodesDark from "@/shots/nodes-dark.webp";
import rulesLight from "@/shots/rules-light.webp";
import rulesDark from "@/shots/rules-dark.webp";
import proxiesLight from "@/shots/proxies-light.webp";
import proxiesDark from "@/shots/proxies-dark.webp";
import forwardsLight from "@/shots/forwards-light.webp";
import forwardsDark from "@/shots/forwards-dark.webp";

const management = [
  {
    title: "节点管理",
    description: "每台设备都有独立的虚拟 IP。用名称、地址或分组就能找到设备，查看在线状态。",
    light: nodesLight, dark: nodesDark,
    alt: "节点列表中，台式机和笔记本都在线，同属 personal 分组。",
  },
  {
    title: "访问策略",
    description: "按组设置单向或双向访问。图中的个人电脑和办公电脑都能访问服务器，服务器不能主动连回电脑。",
    light: rulesLight, dark: rulesDark,
    alt: "两条单向策略分别允许 personal 和 office 访问 servers，默认双向策略已关闭。",
  },
];

const extensions = [
  {
    title: "出口代理",
    description: "让笔记本上的浏览器通过 SOCKS5 或 HTTP 代理从 VPS 上网，其他应用继续使用本地网络。",
    light: proxiesLight, dark: proxiesDark,
    alt: "笔记本上的本地代理同时支持 SOCKS5 和 HTTP，出口为 vps 节点。",
  },
  {
    title: "端口转发",
    description: "办公室电脑通过家里的 NAS 访问打印机。打印机无需安装客户端，打印端口也无需向公网开放。",
    light: forwardsLight, dark: forwardsDark,
    alt: "笔记本通过 nas 访问路由器，办公室电脑通过 nas 访问打印机。",
  },
];

function Screens({ items }: { items: typeof management }) {
  return (
    <div className="mt-8 grid gap-x-10 gap-y-12 md:mt-10 md:grid-cols-2 lg:gap-x-14">
      {items.map(({ title, description, alt, light, dark }) => (
        <figure key={title} className="flex flex-col justify-between gap-5">
          <figcaption>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-1.5 text-pretty text-muted-foreground">{description}</p>
          </figcaption>
          <Zoom label={title}>
            <Shot wide={{ light, dark }} alt={alt} className="h-auto w-full" />
          </Zoom>
        </figure>
      ))}
    </div>
  );
}

export function Console() {
  return (
    <>
      <Section id="console" title="网络管理">
        <p className="mt-4 max-w-3xl text-pretty text-muted-foreground md:text-lg">
          一个控制器可以管理多个相互隔离的网络。接入身份服务后，成员可用<a href={docs("maintain/browser-login")} className="link">公司账号（OIDC）</a>加入指定网络。
        </p>
        <Screens items={management} />
      </Section>
      <Section id="extensions" title="网络扩展">
        <Screens items={extensions} />
        <p className="mt-8 border-t pt-6 text-pretty text-muted-foreground">
          控制器内置 <a className="link" href={docs("maintain/mcp")}>MCP 服务</a>。你可以按网络授权 AI 助手查看节点、运行诊断或调整访问策略。
        </p>
      </Section>
    </>
  );
}
