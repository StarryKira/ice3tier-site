import Link from "next/link";
import { button } from "@/components/button";
import { ReleaseInfo } from "@/components/Release";
import { repo } from "@/links";
import { latestRelease } from "@/release";

export async function Get() {
  const release = await latestRelease();
  return (
    <section aria-labelledby="get" className="wrap mt-24 md:mt-32">
      <div className="rounded-2xl bg-muted px-6 py-14 text-center md:rounded-3xl md:py-20">
        <h2 id="get" className="font-title text-[2rem] leading-tight tracking-[-.01em] md:text-[2.75rem]">下载 ice3tier</h2>
        <p className="mt-3 text-muted-foreground">
          支持 Linux、macOS 和 Windows
          <ReleaseInfo initial={release} compact />
        </p>
        <p className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/download" className={button.primary}>选择平台</Link>
          <a href={repo} className={button.outline}>查看源码</a>
        </p>
      </div>
    </section>
  );
}
