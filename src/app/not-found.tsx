import type { Metadata } from "next";
import Link from "next/link";
import { button } from "@/components/button";
import { docs } from "@/links";

export const metadata: Metadata = { title: "没有这个页面" };

export default function NotFound() {
  return (
    <div className="wrap pt-20 text-center md:pt-32">
      <h1 className="font-title text-[2.125rem] leading-tight tracking-[-.01em] md:text-[2.75rem]">没有这个页面</h1>
      <p className="mt-4 text-muted-foreground">地址可能写错了，或者页面已经移走。使用方法都在文档里。</p>
      <p className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={button.primary}>回到首页</Link>
        <a href={docs()} className={button.outline}>打开文档</a>
      </p>
    </div>
  );
}
