import type { StaticImageData } from "next/image";

type Shades = { light: StaticImageData; dark: StaticImageData };

/** A picture of the web UI of ice3tier, by day or by night like the page around it. The files are used as they are: compressing them again would blur the letters. */
export function Shot({ alt, wide, phone, first, className }: { alt: string; wide: Shades; phone?: Shades; first?: boolean; className?: string }) {
  const night = "(prefers-color-scheme: dark)";
  const small = "(max-width: 639px)";
  return (
    <picture>
      {phone && <source media={`${small} and ${night}`} srcSet={phone.dark.src} width={phone.dark.width} height={phone.dark.height} />}
      {phone && <source media={small} srcSet={phone.light.src} width={phone.light.width} height={phone.light.height} />}
      <source media={night} srcSet={wide.dark.src} />
      <img src={wide.light.src} width={wide.light.width} height={wide.light.height} alt={alt} className={className}
        loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
    </picture>
  );
}
