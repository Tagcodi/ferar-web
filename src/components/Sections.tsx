import Link from "next/link";
import { ArrowRight, FileText, KeyRound, MapPin, Package, ShoppingBasket, Tag, UtensilsCrossed } from "lucide-react";
import { LiveDot, Wordmark } from "./Brand";
import { DeliveryCard } from "./DeliveryCard";
import { Reveal } from "./Motion";
import { buttonPrimary, buttonQuiet, Eyebrow } from "./Site";

/* ─── Home ───────────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20">
      <Reveal>
        <p className="flex items-center gap-2 text-sm font-medium text-ink-2">
          <LiveDot /> Delivering across Addis Ababa
        </p>
        <h1 className="mt-6 text-[44px] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[64px] lg:text-[76px]">
          Anything, across Addis. <span className="text-primary">Fast.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-ink-2">
          Packages, food, groceries and documents, picked up by a Tolo rider you follow live on the map until it reaches the door.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="#download" className={buttonPrimary}>Get the app</Link>
          <Link href="/business" className={buttonQuiet}>Send for your business</Link>
        </div>
        <p className="mt-10 text-sm text-mist">
          <span className="font-ethiopic text-lg text-ink">ቶሎ</span>&ensp;tolo, Amharic for quickly
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <DeliveryCard />
      </Reveal>
    </section>
  );
}

const sendables = [
  { icon: Package, title: "Packages", text: "Parcels to family, returns, the thing you forgot at the office" },
  { icon: UtensilsCrossed, title: "Food", text: "From the restaurant to your table while it is still hot" },
  { icon: ShoppingBasket, title: "Groceries", text: "A full basket from the market, without the taxi queue" },
  { icon: FileText, title: "Documents", text: "Contracts and papers handed over in person, with a code" },
];

const promises = [
  { icon: Tag, title: "The price before you book", text: "Set pickup and drop-off and you see the fare in birr before a rider is assigned." },
  { icon: MapPin, title: "Your rider on the map", text: "Watch the rider move street by street, with a live arrival time that updates as they ride." },
  { icon: KeyRound, title: "A code for every delivery", text: "Each delivery gets its own code, so it is handed to the right person." },
];

export function Sendables() {
  return (
    <section id="send" className="border-t border-line bg-raised">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>What you can send</Eyebrow>
          <h2 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[44px]">If a rider can carry it, Tolo can bring it</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {sendables.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05} className="border-t border-line-strong pt-6">
              <Icon size={20} strokeWidth={1.5} className="text-ink-2" />
              <h3 className="mt-6 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="grid size-10 place-items-center rounded-[12px] bg-lavender text-primary">
                <Icon size={18} strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink-2">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Set pickup and drop-off", text: "Type a place or drop a pin on the map." },
  { title: "Check the price and book", text: "The fare is shown up front. Pay from your Tolo wallet." },
  { title: "A rider collects it", text: "A nearby Tolo rider accepts and heads to the pickup." },
  { title: "Follow it to the door", text: "Track the ride live and hand over with the delivery code." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-8 lg:grid-cols-[1fr_440px] lg:items-center">
      <div>
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[44px]">From pickup to door in four steps</h2>
        </Reveal>
        <ol className="mt-12 grid gap-0">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.05} className="grid grid-cols-[40px_1fr] gap-5">
                <div className="flex flex-col items-center">
                  <span className="grid size-10 place-items-center rounded-full border border-line-strong bg-raised text-sm text-ink tabular-nums">{i + 1}</span>
                  {i < steps.length - 1 && <span className="w-px flex-1 bg-line-strong" />}
                </div>
                <div className={i < steps.length - 1 ? "pb-10 pt-2" : "pt-2"}>
                  <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-7 text-ink-2">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <Reveal delay={0.1}>
        <RiderPanel />
      </Reveal>
    </section>
  );
}

function RiderPanel() {
  const points = [
    "Go online only when you want to work",
    "See pickup, drop-off and payout before you accept",
    "Follow your earnings and payouts in the app",
  ];
  return (
    <div className="rounded-[28px] bg-night p-8 text-white">
      <div className="flex items-center gap-2 text-sm text-white/70">
        <LiveDot className="ring-white/20" /> Tolo Rider
      </div>
      <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-[-0.02em]">Earn by delivering across Addis, on your own hours</h3>
      <ul className="mt-8 grid gap-4 border-t border-white/10 pt-6">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[15px] leading-6 text-white/80">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-lime" />
            {p}
          </li>
        ))}
      </ul>
      <Link href="/rider" className="mt-10 inline-flex h-12 items-center gap-2 rounded-[14px] bg-white px-6 text-[15px] font-semibold text-night transition-[background-color,transform] duration-150 ease-brand hover:bg-lavender active:scale-[0.98]">
        Become a rider <ArrowRight size={16} strokeWidth={1.5} />
      </Link>
    </div>
  );
}

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.42c1.39.07 2.35.76 3.16.78 1.2-.25 2.35-1 3.56-.84 1.5.19 2.63.89 3.37 2.21-3.07 1.84-2.56 5.91.44 7.1-.51 1.38-1.19 2.75-2.53 3.61zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
);
const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11.6 11.6 2.4 2.4-11 6.3 8.6-8.7Zm3.9-4 2.6 1.5c.8.5.8 1.7 0 2.2l-2.6 1.5-2.7-2.6 2.7-2.6ZM6.6 1.9l11 6.3-2.4 2.4-8.6-8.7Z" /></svg>
);

export function Download() {
  return (
    <section id="download" className="px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-primary">
        <div className="grid items-center gap-12 px-8 py-16 sm:px-12 lg:grid-cols-[1fr_auto] lg:py-20">
          <Reveal>
            <h2 className="max-w-xl text-[36px] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[52px]">Your next delivery is a few taps away</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-white/80">Get Tolo for iPhone or Android and send your first delivery today.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#" className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-white px-5 text-[15px] font-semibold text-night transition-[background-color,transform] duration-150 ease-brand hover:bg-lavender active:scale-[0.98]">
                <AppleIcon /> App Store
              </a>
              <a href="#" className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-night px-5 text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 ease-brand hover:bg-night-2 active:scale-[0.98]">
                <PlayIcon /> Google Play
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="hidden lg:block">
            {/* the app icon from brand/logo/tolo-icon.svg, at scale */}
            <svg viewBox="0 0 1024 1024" className="size-64 rounded-[56px] shadow-[0_24px_48px_-16px_rgba(20,17,43,0.5)]" aria-hidden>
              <rect width="1024" height="1024" rx="228" fill="#14112B" />
              <g transform="translate(-14 0)">
                <g fill="none" stroke="#FFFFFF" strokeWidth="124" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M410 236 V610 Q410 776 576 776 H612" />
                  <path d="M292 432 H556" />
                </g>
                <circle cx="730" cy="432" r="84" fill="#C8F560" />
              </g>
            </svg>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Inner pages ────────────────────────────────────────────────────────── */

export function PageHero({ badge, title, text }: { badge: string; title: string; text: string }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 sm:px-8 sm:pt-28">
      <Reveal className="max-w-3xl">
        <Eyebrow>{badge}</Eyebrow>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-2">{text}</p>
      </Reveal>
    </section>
  );
}

export function FeatureList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
      <div className="grid border-t border-line md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05} className="border-line py-10 md:px-8 md:first:pl-0 md:[&:not(:first-child)]:border-l max-md:border-b">
            <span className="text-xs text-mist tabular-nums">0{i + 1}</span>
            <h2 className="mt-4 text-xl font-semibold text-ink">{item.title}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink-2">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PageCta() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-raised p-8 ring-1 ring-line sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <Wordmark className="h-6 w-auto" />
          <span className="text-[15px] text-ink-2">Anything, across Addis. Fast.</span>
        </div>
        <Link href="/#download" className={buttonPrimary}>Get the app</Link>
      </div>
    </section>
  );
}
