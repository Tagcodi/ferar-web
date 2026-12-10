import Link from "next/link";

/** The Tolo wordmark from brand/logo/tolo-wordmark.svg, drawn inline so it can sit on light or dark. */
export function Wordmark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const stroke = tone === "dark" ? "#14112B" : "#FFFFFF";
  return (
    <svg className={className} viewBox="-40 -50 1490 750" role="img" aria-label="Tolo">
      <g fill="none" stroke={stroke} strokeWidth="100" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 70 V460 Q110 600 250 600 H270" />
        <path d="M10 260 H222" />
        <circle cx="526" cy="420" r="130" />
        <path d="M826 0 V460 Q826 600 966 600 H986" />
        <circle cx="1270" cy="420" r="130" />
      </g>
      <circle cx="1270" cy="420" r="56" fill={tone === "dark" ? "#5B3DF5" : "#C8F560"} />
    </svg>
  );
}

export function BrandLockup({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" aria-label="Tolo home" className="inline-flex items-center">
      <Wordmark tone={tone} className="h-7 w-auto" />
    </Link>
  );
}

/** Signature: the lime dot from the logo marks anything live. */
export function LiveDot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 rounded-full bg-lime ring-2 ring-night/80 ${className}`} />;
}
