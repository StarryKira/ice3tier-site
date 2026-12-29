import Link from "next/link";
import { docs, repo } from "@/links";
import { Brand } from "./Brand";

const item = "rounded-md px-2.5 py-2 text-[.9375rem] leading-none whitespace-nowrap hover:bg-muted max-[360px]:px-1.5 sm:px-3";

export function Header() {
  return (
    <header className="wrap flex h-17 items-center justify-between gap-2 sm:gap-4">
      <div className="flex items-center gap-5">
        <Brand />
        <nav aria-label="主导航" className="flex items-center max-sm:hidden">
          <Link href="/#features" className={item}>特性</Link>
          <Link href="/#benchmarks" className={item}>实测</Link>
          <Link href="/#console" className={item}>界面预览</Link>
          <a href={docs()} className={item}>文档</a>
        </nav>
      </div>
      <nav aria-label="源码和下载" className="flex items-center gap-1.5">
        <a href={docs()} className={`${item} sm:hidden`}>文档</a>
        <a href={repo} className={item}>GitHub</a>
        <Link href="/download" className="rounded-md bg-muted px-4 py-2.5 text-[.9375rem] leading-none font-medium whitespace-nowrap hover:bg-border max-[360px]:px-2.5">下载</Link>
      </nav>
    </header>
  );
}
