"use client";

import { useEffect, useRef, useState } from "react";

const SAID = { idle: "复制", copied: "已复制", selected: "已选中" };

/** Commands to run, with a button that copies them. What stands in <> is marked: the reader has to fill it in. */
export function Code({ children: text, label }: { children: string; label: string }) {
  const code = useRef<HTMLElement>(null);
  const [state, setState] = useState<keyof typeof SAID>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      // No clipboard on plain HTTP or without permission. The reader can still press the copy keys.
      if (code.current) getSelection()?.selectAllChildren(code.current);
      setState("selected");
    }
  }

  return (
    <div className="relative rounded-md bg-muted text-foreground">
      <pre className="py-3.5 pr-18 pl-4 text-[.8125rem] leading-6 wrap-anywhere whitespace-pre-wrap">
        <code ref={code}>
          {text.split(/(<[^<>\n]+>)/).map((part, i) => (i % 2 ? <mark key={i} className="inline-block rounded-sm bg-accent text-accent-foreground">{part}</mark> : part))}
        </code>
      </pre>
      <button type="button" onClick={copy} aria-label={`复制命令：${label}`}
        className="absolute top-2 right-2 h-8 rounded-sm px-2.5 text-[.8125rem] font-medium text-muted-foreground transition-colors hover:bg-foreground/6 hover:text-foreground">
        {SAID[state]}
      </button>
      <span role="status" className="sr-only">{state !== "idle" && SAID[state]}</span>
    </div>
  );
}
