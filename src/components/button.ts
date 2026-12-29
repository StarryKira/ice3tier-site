const base = "inline-flex h-11 items-center justify-center rounded-md px-5 font-medium whitespace-nowrap transition-colors select-none";

/** Links that look like the buttons of ice3cloud. At most one primary on a screen. */
export const button = {
  primary: `${base} bg-primary text-primary-foreground hover:bg-primary-hover`,
  outline: `${base} border border-border-strong bg-card hover:bg-muted`,
};
