import type { ReactNode } from "react";

/** One part of the home page. New letters in a title have to go into art/titles.txt too. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="wrap mt-24 md:mt-32">
      <h2 id={id} className="font-title text-[2rem] leading-tight tracking-[-.01em] md:text-[2.75rem]">{title}</h2>
      {children}
    </section>
  );
}
