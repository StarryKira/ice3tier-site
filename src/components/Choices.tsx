"use client";

import { type ReactNode, useId, useState } from "react";

/** Several ways to do the same thing, one at a time. */
export function Choices({ legend, choices }: { legend: string; choices: { name: string; content: ReactNode }[] }) {
  const id = useId();
  const [chosen, setChosen] = useState(0);
  return (
    <div>
      <fieldset className="mb-3 flex w-fit gap-0.5 rounded-md bg-muted p-1">
        <legend className="sr-only">{legend}</legend>
        {choices.map(({ name }, i) => (
          <label key={name} className="rounded-sm px-3 py-1 text-[.8125rem] leading-5 text-muted-foreground transition-colors select-none hover:text-foreground has-checked:bg-card has-checked:font-medium has-checked:text-foreground has-checked:shadow-xs has-focus-visible:outline-2 has-focus-visible:outline-ring">
            <input type="radio" name={id} checked={i === chosen} onChange={() => setChosen(i)} className="sr-only" />
            {name}
          </label>
        ))}
      </fieldset>
      {choices.map(({ name, content }, i) => <div key={name} hidden={i !== chosen}>{content}</div>)}
    </div>
  );
}
