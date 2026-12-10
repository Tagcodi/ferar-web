import Link from "next/link";
import { Menu } from "lucide-react";
import { BrandLockup, Wordmark } from "./Brand";
import { MotionRoot, ScrollProgress } from "./Motion";

const nav = [
  { href: "/customer", label: "Send" },
  { href: "/rider", label: "Ride with Tolo" },
  { href: "/business", label: "Business" },
  { href: "/safety", label: "Safety" },
  { href: "/support", label: "Support" },
];

export const buttonPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-primary px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 ease-brand hover:bg-primary-press active:scale-[0.98]";
export const buttonQuiet =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[14px] border border-line-strong bg-raised px-6 text-[15px] font-semibold text-ink transition-[border-color,transform] duration-150 ease-brand hover:border-ink/30 active:scale-[0.98]";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
        <BrandLockup />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink-2 transition-colors duration-150 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#download" className="inline-flex h-10 items-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-press">
            Get the app
          </Link>
          <details className="group relative lg:hidden">
            <summary aria-label="Menu" className="grid size-10 cursor-pointer list-none place-items-center rounded-[12px] border border-line-strong text-ink [&::-webkit-details-marker]:hidden">
              <Menu size={18} strokeWidth={1.5} />
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-12 grid w-56 gap-1 rounded-2xl border border-line bg-raised p-2 shadow-[0_12px_32px_rgba(20,17,43,0.12)]">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-[10px] px-3 py-2 text-sm font-medium text-ink-2 hover:bg-sunk hover:text-ink">
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Wordmark className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-mist">
            On-demand delivery across Addis Ababa. <span className="font-ethiopic">ቶሎ</span> means quickly.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterColumn title="Tolo" links={[["Send with Tolo", "/customer"], ["Ride with Tolo", "/rider"], ["Tolo Business", "/business"]]} />
          <FooterColumn title="Help" links={[["Safety", "/safety"], ["Support", "/support"]]} />
          <FooterColumn title="Team" links={[["Tolo Ops sign in", "https://feraradmin.tagcodi.com"]]} />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl justify-between border-t border-line px-6 py-6 text-xs text-mist sm:px-8">
        <span>© 2026 Tolo</span>
        <span>Addis Ababa</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <ul className="mt-4 grid gap-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-sm text-mist transition-colors duration-150 hover:text-ink">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot>
      <ScrollProgress />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </MotionRoot>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium text-primary">{children}</p>;
}
