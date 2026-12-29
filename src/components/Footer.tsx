import Link from "next/link";
import { changelog, docs, releases, repo } from "@/links";
import { Brand } from "./Brand";

const COLUMNS: [title: string, links: [name: string, address: string][]][] = [
  ["ice3tier", [["下载", "/download"], ["测试报告", "/benchmarks"], ["更新日志", changelog], ["发布页", releases]]],
  ["文档", [["部署", docs("deploy/overview")], ["升级", docs("maintain/upgrade")], ["备份", docs("maintain/backup")], ["排查问题", docs("reference/troubleshooting")]]],
  ["GitHub", [["源码", repo], ["反馈问题", `${repo}/issues`]]],
];

const item = "rounded-sm hover:underline hover:underline-offset-4";

export function Footer() {
  return (
    <footer className="wrap mt-20 grid gap-x-12 gap-y-10 border-t py-12 text-sm md:mt-28 md:grid-cols-[1fr_auto]">
      <div>
        <Brand />
        <p className="mt-3 text-muted-foreground">以 MIT 或 Apache-2.0 许可开源。</p>
      </div>
      <nav aria-label="页脚导航" className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 md:gap-x-20">
        {COLUMNS.map(([title, links]) => (
          <div key={title}>
            <p className="text-muted-foreground">{title}</p>
            <ul className="mt-2.5 space-y-2">
              {links.map(([name, address]) => <li key={name}>{address.startsWith("/") ? <Link href={address} className={item}>{name}</Link> : <a href={address} className={item}>{name}</a>}</li>)}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}
