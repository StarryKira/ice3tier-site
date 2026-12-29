import Link from "next/link";
import { button } from "@/components/button";
import { Shot } from "@/components/Shot";
import { docs } from "@/links";
import dark from "@/shots/topology-dark.webp";
import light from "@/shots/topology-light.webp";
import phoneDark from "@/shots/topology-phone-dark.webp";
import phoneLight from "@/shots/topology-phone-light.webp";

export function Hero() {
  return (
    <div className="wrap pt-14 text-center md:pt-24">
      <h1 className="font-title text-[2.5rem] leading-[1.2] tracking-[-.01em] sm:text-[3.25rem] lg:text-[4rem]">
        <span className="inline-block">把异地设备</span><span className="inline-block">连成一个私网</span>
      </h1>
      <p className="mx-auto mt-5 max-w-150 text-muted-foreground md:mt-6 md:text-lg md:leading-relaxed">
        ice3tier 是开源的自托管 Mesh VPN，<span className="block sm:inline">网络核心用纯 Rust 编写。</span>
        <span className="block">在外也能用内网地址访问家里的 NAS，<span className="block sm:inline">无需向公网开放文件服务。</span></span>
      </p>
      <p className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/download" className={button.primary}>下载 ice3tier</Link>
        <a href={docs("deploy/overview")} className={button.outline}>部署指南</a>
      </p>
      <div className="mt-12 rounded-2xl bg-accent p-3 sm:p-6 md:mt-18 md:rounded-3xl lg:p-12">
        <Shot first alt="ice3tier 网络拓扑图。家中的三台设备彼此直连，办公室电脑通过 vps 中继访问它们。"
          wide={{ light, dark }} phone={{ light: phoneLight, dark: phoneDark }} className="h-auto w-full rounded-lg shadow-sheet md:rounded-xl" />
        {/* The legend is in the picture, but not in the part that phones get. */}
        <p className="mt-3 mb-1 text-sm text-muted-foreground sm:hidden">绿线表示直连，紫线表示通过 vps 中继</p>
      </div>
    </div>
  );
}
