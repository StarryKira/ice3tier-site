"use client";

import { type ReactNode, useRef } from "react";

/** Keep the original 2× screenshot legible on phones, even if it needs a horizontal scroll. */
export function Zoom({ label, children }: { label: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label={`放大查看${label}截图`}
        aria-haspopup="dialog"
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card text-left shadow-sheet transition-colors hover:border-border-strong"
        onClick={() => dialog.current?.showModal()}
      >
        {children}
        <span className="absolute right-3 bottom-3 rounded-md border bg-card/95 p-2 shadow-xs transition-opacity pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" />
          </svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={`${label}截图`}
        className="fixed inset-0 m-auto w-[min(94vw,98dvh,60rem)] max-w-none overflow-hidden rounded-xl border bg-card text-foreground shadow-sheet backdrop:bg-black/55"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div className="flex items-center justify-between border-b py-1 pr-1 pl-4 text-sm">
          <span>ice3tier · {label}</span>
          <button type="button" aria-label="关闭截图" className="grid size-10 place-items-center rounded-md hover:bg-muted" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <div className="max-h-[calc(90dvh-3.2rem)] overflow-auto overscroll-contain">
          <div className="min-w-140">{children}</div>
        </div>
      </dialog>
    </>
  );
}
