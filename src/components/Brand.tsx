import Link from "next/link";

const CUBES = [[9.5, 20.6], [22.5, 20.6], [16, 9.6]] as const;

/** Three stacked ice cubes, the mark that ice3tier shares with ice3cloud. The same drawing is in app/icon.svg. */
export function Brand() {
  return (
    <Link href="/" className="-m-1 inline-flex items-center gap-2.5 rounded-md p-1 text-lg leading-none font-semibold tracking-[-.01em]">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-6.5">
        {CUBES.map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`} stroke="#0b4a78" strokeWidth=".7" strokeLinejoin="round">
            <path fill="#e9f8ff" d="M0-7 6-3.6 0-.2-6-3.6Z" />
            <path fill="#8fd0ef" d="M-6-3.6 0-.2V6.8L-6 3.4Z" />
            <path fill="#3b93cf" d="M6-3.6 0-.2V6.8L6 3.4Z" />
          </g>
        ))}
      </svg>
      ice3tier
    </Link>
  );
}
