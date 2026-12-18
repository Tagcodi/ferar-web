import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, FileText, Headset, KeyRound, Languages, MapPin, MessageSquareText, Package, Route, ShoppingBasket, Tag, Undo2, UtensilsCrossed } from "lucide-react";
import { AppPhone } from "./AppPhone";
import { LiveDot, Wordmark } from "./Brand";
import { Faq } from "./Faq";
import { Headline, Parallax, Reveal } from "./Motion";
import { steps } from "./steps";
import { buttonPrimary, buttonQuiet, Eyebrow } from "./Site";

/* ─── Home ───────────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20">
      <div>
        <Reveal>
          <p className="flex items-center gap-2 text-sm font-medium text-ink-2">
            <span className="relative flex">
              <span aria-hidden className="ping absolute inset-0 rounded-full bg-lime" />
              <LiveDot />
            </span>
            Delivering across Addis Ababa
          </p>
        </Reveal>
        <Headline
          text="Anything, across Addis."
          accent="Fast."
          className="mt-6 text-[44px] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[64px] lg:text-[76px]"
        />
        <Reveal delay={0.55}>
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
      </div>
      <Reveal delay={0.2} className="relative">
        {/* soft Jacaranda and lime shapes behind the phones, echoing the logo's dot */}
        <div aria-hidden className="absolute right-0 top-[6%] aspect-square w-[62%] rounded-full bg-lavender" />
        <div aria-hidden className="absolute bottom-[4%] left-[4%] size-20 rounded-full bg-lime/70" />
        <Parallax distance={30} className="relative mx-auto w-[min(100%,480px,calc((100svh-8rem)*0.72))] min-w-[280px]">
          <AppPhone screens={["home"]} eager className="absolute left-0 top-[9%] w-[52%] -rotate-6" />
          <AppPhone screens={["track"]} eager className="relative ml-auto w-[62%]" />
        </Parallax>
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
  { icon: Tag, title: "The price before you book", text: "Priced by the real road distance and your package size, in birr, before a rider is assigned." },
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
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sendables.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="group h-full rounded-[24px] bg-paper p-6 ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(20,17,43,0.35)]">
                <span className="grid size-11 place-items-center rounded-[14px] bg-raised text-ink-2 ring-1 ring-line transition-colors duration-300 group-hover:bg-primary group-hover:text-white group-hover:ring-primary">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className="mt-8 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{text}</p>
              </div>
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

const updates = [
  { icon: Route, title: "Up to 6 drop-offs in one order", text: "Send to several people on one trip. Each stop has its own receiver, package and code, and you see the price for every stop you add." },
  { icon: MessageSquareText, title: "Receivers follow it too", text: "Everyone you send to gets an SMS link to watch the rider live. No app needed." },
  { icon: Undo2, title: "Back to you if nobody answers", text: "If no one is there, the rider waits a few minutes, then brings the package back to you." },
  { icon: Languages, title: "Tolo in Amharic", text: "Use the app in Amharic or English, whichever you prefer." },
];

/** What changed in the app lately, told next to the real route screen. */
export function NewInTolo() {
  return (
    <section id="new" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div aria-hidden className="absolute inset-x-[12%] top-[8%] aspect-square rounded-full bg-lavender" />
          <div className="relative mx-auto grid w-[min(100%,420px)] grid-cols-2 items-start gap-4">
            <AppPhone screens={["route"]} className="mt-12" />
            <AppPhone screens={["price"]} />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal className="max-w-xl">
            <Eyebrow>New in Tolo</Eyebrow>
            <h2 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[44px]">One trip, many doors</h2>
            <p className="mt-4 text-[17px] leading-8 text-ink-2">Book once and the rider delivers to every stop in turn, while you and each receiver follow along.</p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {updates.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <span className="grid size-10 place-items-center rounded-[12px] bg-lavender text-primary">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-7 text-ink-2">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Static "How it works": shown instead of the pinned phone story when reduced motion is on. */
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
        <AppPhone screens={["code"]} className="mx-auto w-[min(320px,72vw)]" />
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
    <div className="flex h-full flex-col rounded-[28px] bg-night p-8 text-white">
      <div className="flex items-center gap-2 text-sm text-white/70">
        <LiveDot className="ring-white/20" /> Tolo Rider
      </div>
      <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-[-0.02em]">Earn by delivering across Addis, on your own hours</h3>
      <ul className="mt-8 grid flex-1 content-start gap-4 border-t border-white/10 pt-6">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[15px] leading-6 text-white/80">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-lime" />
            {p}
          </li>
        ))}
      </ul>
      <Link href="/rider" className="mt-10 inline-flex self-start h-12 items-center gap-2 rounded-[14px] bg-white px-6 text-[15px] font-semibold text-night transition-[background-color,transform] duration-150 ease-brand hover:bg-lavender active:scale-[0.98]">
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
          <Reveal delay={0.1} className="hidden lg:block [&_svg]:-rotate-6 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-brand hover:[&_svg]:rotate-0 hover:[&_svg]:scale-105">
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

const areas = [
  ["ቦሌ", "Bole"], ["ፒያሳ", "Piassa"], ["ካዛንቺስ", "Kazanchis"], ["መገናኛ", "Megenagna"], ["ሳርቤት", "Sarbet"], ["ሜክሲኮ", "Mexico"],
  ["አራት ኪሎ", "Arat Kilo"], ["ስድስት ኪሎ", "Sidist Kilo"], ["ለቡ", "Lebu"], ["ገርጂ", "Gerji"], ["አያት", "Ayat"],
];

/** Endless strip of Addis neighbourhoods; CSS-driven, stops for reduced motion. */
export function AreaMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {areas.map(([am, en]) => (
        <li key={en} className="flex items-center gap-3 pr-12 text-xl font-semibold tracking-[-0.01em] text-ink sm:text-2xl">
          <span className="font-ethiopic text-base font-medium text-mist">{am}</span>
          {en}
          <span aria-hidden className="ml-9 size-2 rounded-full bg-primary/30" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Neighbourhoods across Addis" className="marquee-mask overflow-hidden border-y border-line bg-raised py-6">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

const safety = [
  { icon: KeyRound, title: "A code for every handover", text: "The rider hands over only when the person at the door gives the delivery code." },
  { icon: MapPin, title: "Live on the map, start to finish", text: "Every delivery is tracked from pickup to door, so you always know where it is." },
  { icon: BadgeCheck, title: "Riders checked before they ride", text: "Tolo riders are verified before they take their first delivery." },
  { icon: Headset, title: "Support that sees the whole trip", text: "Each delivery keeps its own timeline, so help starts from what happened, not from scratch." },
];

export function SafetyBand() {
  return (
    <section className="px-4 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-night px-8 py-20 text-white sm:px-12">
        {/* the logo's lime dot, very large and quiet */}
        <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full border-[48px] border-white/[0.04]" />
        <div aria-hidden className="absolute right-20 top-20 size-6 rounded-full bg-lime" />
        <Reveal className="relative max-w-2xl">
          <p className="text-sm font-medium text-lime">Safety</p>
          <h2 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.025em] sm:text-[44px]">Handed to the right person, every time</h2>
        </Reveal>
        <div className="relative mt-14 grid gap-px overflow-hidden rounded-[20px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {safety.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.07} className="h-full bg-night p-7">
              <Icon size={22} strokeWidth={1.5} className="text-lime" />
              <h3 className="mt-8 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="relative mt-10">
          <Link href="/safety" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-lime">
            How Tolo keeps deliveries safe <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function WaysIn() {
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-6 py-24 sm:px-8 lg:grid-cols-2">
      <Reveal className="h-full">
        <RiderPanel />
      </Reveal>
      <Reveal delay={0.1} className="h-full">
        <div className="flex h-full flex-col rounded-[28px] bg-lavender p-8">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Building2 size={16} strokeWidth={1.75} /> Tolo Business
          </div>
          <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink">Deliveries for your shop, restaurant or office</h3>
          <ul className="mt-8 grid flex-1 content-start gap-4 border-t border-primary/15 pt-6">
            {["Send to your customers across the city, every day", "Follow every order live, like any Tolo delivery", "One place for your deliveries and what they cost"].map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-6 text-ink-2">
                <span className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                {t}
              </li>
            ))}
          </ul>
          <Link href="/business" className={`${buttonPrimary} mt-10 self-start`}>
            Tolo for business <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

const faqs = [
  { q: "How much does a delivery cost?", a: "The fare depends on the road distance and the package size. You see it in birr as soon as you set pickup and drop-off, before you book. Each extra drop-off adds to the price, and you see that too." },
  { q: "Can I send to several places at once?", a: "Yes. One order can have up to 6 drop-offs, each with its own receiver and package, up to 15 kg in total for one rider." },
  { q: "Does the receiver need the app?", a: "No. Each receiver gets an SMS with a link to follow the rider live and their own delivery code." },
  { q: "What if nobody is there to receive it?", a: "The rider waits a few minutes, then brings the package back to you. A return fee may apply, and you see it in the app." },
  { q: "How do I pay?", a: "Cash to the rider, or from your Tolo wallet, right in the app." },
  { q: "Is Tolo in Amharic?", a: "Yes. The Tolo app works in Amharic and English. Switch any time in your profile." },
  { q: "What is the delivery code?", a: "Every delivery gets its own code. The rider hands the item over only when the person receiving it gives that code, so it reaches the right hands." },
  { q: "Can I follow my delivery?", a: "Yes. Your rider moves on the map street by street, and the arrival time updates as they ride." },
  { q: "What can't I send?", a: "Anything illegal or dangerous, and anything too big or heavy for one rider to carry. If you are not sure, ask Support before you book." },
  { q: "How do I become a Tolo rider?", a: "Start on the Ride with Tolo page. Once you are verified, you go online whenever you want to work." },
];

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
      <Reveal>
        <Eyebrow>Questions</Eyebrow>
        <h2 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[44px]">Good to know</h2>
        <p className="mt-4 max-w-sm text-[15px] leading-7 text-ink-2">
          Something else? <Link href="/support" className="font-semibold text-primary hover:underline">Ask Support</Link>
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <Faq items={faqs} />
      </Reveal>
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
