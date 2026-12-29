import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Download as DownloadIcon, Headset, KeyRound, Languages, MapPin, MessageSquareText, Route, Tag, Undo2 } from "lucide-react";
import { AppPhone, DeepPhone } from "./AppPhone";
import { LiveDot, Wordmark } from "./Brand";
import { Faq } from "./Faq";
import { HeroStage } from "./HeroStage";
import { Headline, Reveal, Tilt } from "./Motion";
import { steps } from "./steps";
import { buttonPrimary, buttonQuiet, Eyebrow } from "./Site";

const h2 = "mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[52px]";

/** One of the rendered objects in public/3d (source: scripts/objects.html). Decorative: the text beside it says the same. */
function Object3d({ name, className = "", width = 900, height = 900, sizes = "(min-width: 1024px) 420px, 80vw" }: { name: string; className?: string; width?: number; height?: number; sizes?: string }) {
  return <Image src={`/3d/${name}.webp`} alt="" width={width} height={height} sizes={sizes} className={`h-auto ${className}`} />;
}

/* ─── Home ───────────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* the logo's dot, very large, so the dark phone has a colour to stand against */}
      <div aria-hidden className="absolute left-1/2 top-[58%] aspect-square w-[118vw] -translate-x-1/2 rounded-full bg-lavender lg:left-[72.5%] lg:top-1/2 lg:w-[min(54vw,94svh)] lg:-translate-y-1/2" />
      <div className="pointer-events-none relative z-10 mx-auto flex max-w-7xl items-center px-6 pt-12 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:py-16">
        <div className="pointer-events-auto lg:w-[46%]">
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
            className="mt-5 text-[44px] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[64px] lg:mt-6 lg:text-[clamp(60px,5.6vw,84px)]"
          />
          <Reveal delay={0.55}>
            <p className="mt-5 max-w-lg text-[17px] leading-7 text-ink-2 lg:mt-6 lg:text-lg lg:leading-8">
              Packages, food, groceries and documents, picked up by a Tolo rider you follow live on the map until it reaches the door.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-10">
              <Link href="#download" className={buttonPrimary}>Get the app</Link>
              <Link href="/business" className={buttonQuiet}>Send for your business</Link>
            </div>
            <p className="mt-10 hidden text-sm text-mist lg:block">
              <span className="font-ethiopic text-lg text-ink">ቶሎ</span>&ensp;tolo, Amharic for quickly
            </p>
          </Reveal>
        </div>
      </div>
      <HeroStage>
        <div className="absolute left-1/2 top-1/2 w-[min(74vw,300px)] -translate-x-1/2 -translate-y-1/2 lg:left-[72.5%] lg:w-[min(34vw,calc((100svh-9rem)*0.72))]">
          <AppPhone screens={["home"]} eager className="absolute left-0 top-[9%] w-[52%] -rotate-6" />
          <AppPhone screens={["track"]} eager className="relative ml-auto w-[62%]" />
        </div>
      </HeroStage>
    </section>
  );
}

const sendables = [
  { object: "parcel", title: "Packages", text: "Parcels to family, returns, the thing you forgot at the office", card: "bg-lavender lg:col-span-7", wide: true },
  { object: "food", title: "Food", text: "From the restaurant to your table while it is still hot", card: "bg-lime lg:col-span-5", wide: false },
  { object: "groceries", title: "Groceries", text: "A full basket from the market, without the taxi queue", card: "bg-paper lg:col-span-5", wide: false },
  { object: "documents", title: "Documents", text: "Contracts and papers handed over in person, with a code", card: "bg-lavender lg:col-span-7", wide: true },
];

const promises = [
  { icon: Tag, title: "The price before you book", text: "Priced by the real road distance and your package size, in birr, before a rider is assigned." },
  { icon: MapPin, title: "Your rider on the map", text: "Watch the rider move street by street, with a live arrival time that updates as they ride." },
  { icon: KeyRound, title: "A code for every delivery", text: "Each delivery gets its own code, so it is handed to the right person." },
];

export function Sendables() {
  return (
    <section id="send" className="bg-raised">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <Reveal className="max-w-3xl">
          <Eyebrow>What you can send</Eyebrow>
          <h2 className={`${h2} text-ink`}>If a rider can carry it, Tolo can bring it</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {sendables.map(({ object, title, text, card, wide }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08} className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] p-7 sm:p-8 lg:min-h-[400px] ${card}`}>
              <div className="relative z-10 max-w-[260px]">
                <h3 className="text-[26px] font-bold tracking-[-0.02em] text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-2">{text}</p>
              </div>
              <Tilt className={`-mb-10 -mr-6 ml-auto w-[min(290px,86%)] lg:absolute lg:bottom-0 lg:right-2 lg:mb-0 lg:mr-0 ${wide ? "lg:w-[380px]" : "lg:w-[290px]"}`}>
                <Object3d name={object} className="w-full transition-transform duration-500 ease-brand group-hover:-translate-y-2 group-hover:scale-[1.04]" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 lg:mt-20">
          {promises.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05} className="border-t-2 border-ink pt-6">
              <h3 className="flex items-center gap-3 text-lg font-semibold text-ink">
                <Icon size={20} strokeWidth={1.75} className="text-primary" aria-hidden /> {title}
              </h3>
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

/** What changed in the app lately, under a small city where one trip reaches six doors. */
export function NewInTolo() {
  return (
    <section id="new" className="bg-lavender">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:py-32">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-10">
          <Reveal>
            <Eyebrow>New in Tolo</Eyebrow>
            <h2 className={`${h2} text-ink`}>One trip, many doors</h2>
            <p className="mt-5 text-[17px] leading-8 text-ink-2">Book once and the rider delivers to every stop in turn, while you and each receiver follow along.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:-mr-6">
            <Tilt><Object3d name="route" width={1356} height={873} sizes="(min-width: 1024px) 860px, 100vw" className="w-full" /></Tilt>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {updates.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <span className="grid size-11 place-items-center rounded-[14px] bg-primary text-white">
                <Icon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink-2">{text}</p>
            </Reveal>
          ))}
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
          <h2 className={`${h2} text-ink`}>From pickup to door in four steps</h2>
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
        <DeepPhone screens={["code"]} rotate="rotateX(6deg) rotateY(-16deg)" className="mx-auto w-[min(300px,68vw)]" />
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
    <div className="group flex h-full flex-col rounded-[32px] bg-night p-8 text-white sm:p-10">
      <div className="flex items-center gap-2 text-sm text-white/70">
        <LiveDot className="ring-white/20" /> Tolo Rider
      </div>
      <Tilt className="mx-auto my-4 w-[min(300px,80%)]">
        <Object3d name="helmet" className="w-full transition-transform duration-500 ease-brand group-hover:-translate-y-2" />
      </Tilt>
      <h3 className="text-[30px] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[36px]">Earn by delivering across Addis, on your own hours</h3>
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

export function Download() {
  return (
    <section id="download" className="scroll-mt-20 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-primary">
        <div className="grid items-center gap-8 px-8 py-12 sm:px-12 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-16 lg:py-16">
          <Reveal>
            <h2 className="max-w-xl text-[38px] font-bold leading-[1.04] tracking-[-0.035em] text-balance text-white sm:text-[60px]">Try the Tolo Android beta</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-white/90">Choose Customer to send a package or Rider to make deliveries. Open the downloaded APK on your Android phone to install it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/downloads/tolo-customer-beta.apk" download className="inline-flex min-h-12 items-center gap-2 rounded-[14px] bg-white px-5 py-3 text-[15px] font-semibold text-night hover:bg-lavender">
                <DownloadIcon size={18} aria-hidden /> Customer APK · 54 MB
              </a>
              <a href="/downloads/tolo-rider-beta.apk" download className="inline-flex min-h-12 items-center gap-2 rounded-[14px] bg-night px-5 py-3 text-[15px] font-semibold text-white hover:bg-night-2">
                <DownloadIcon size={18} aria-hidden /> Rider APK · 69 MB
              </a>
            </div>
            <h3 className="mt-8 font-semibold text-white">Beta sign-in</h3>
            <p className="mt-2 max-w-md leading-7 text-white/90">Enter your Ethiopian phone number and the one-time code sent by SMS. For testing, use sample details and avoid placing real orders.</p>
          </Reveal>
          <Reveal delay={0.1} className="order-first lg:order-last">
            <Tilt className="w-[180px] sm:w-[240px] lg:w-[400px]"><Object3d name="icon" sizes="400px" className="w-full" /></Tilt>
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
        <li key={en} className="flex items-center gap-3 pr-12 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
          <span className="font-ethiopic text-lg font-medium text-primary sm:text-2xl">{am}</span>
          {en}
          <span aria-hidden className="ml-9 size-3 rounded-full bg-lime ring-[3px] ring-ink" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Neighbourhoods across Addis" className="marquee-mask overflow-hidden border-y border-line bg-raised py-8">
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
    <section className="bg-[linear-gradient(var(--lavender)_50%,var(--paper)_50%)] px-4 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-night px-8 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
        <div className="grid items-center gap-4 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <p className="text-sm font-medium text-lime">Safety</p>
            <h2 className={h2}>Handed to the right person, every time</h2>
          </Reveal>
          <Reveal delay={0.1} className="my-6 lg:my-0">
            <Tilt><Object3d name="code" width={1183} height={462} sizes="(min-width: 1024px) 640px, 100vw" className="w-full" /></Tilt>
          </Reveal>
        </div>
        <div className="relative mt-10 grid gap-px overflow-hidden rounded-[20px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {safety.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="bg-night p-7 max-sm:px-0"><Reveal delay={i * 0.07}>
              <Icon size={22} strokeWidth={1.5} className="text-lime" />
              <h3 className="mt-8 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
            </Reveal></div>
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
    <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-24 pt-5 sm:px-6 lg:grid-cols-2 lg:pb-32">
      <Reveal className="h-full">
        <RiderPanel />
      </Reveal>
      <Reveal delay={0.1} className="h-full">
        <div className="group flex h-full flex-col rounded-[32px] bg-lavender p-8 sm:p-10">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Building2 size={16} strokeWidth={1.75} /> Tolo Business
          </div>
          <Tilt className="mx-auto my-4 w-[min(333px,89%)]">
            <Object3d name="shop" width={1000} className="w-full transition-transform duration-500 ease-brand group-hover:-translate-y-2" />
          </Tilt>
          <h3 className="text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[36px]">Deliveries for your shop, restaurant or office</h3>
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
    <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:pb-32">
      <Reveal className="self-start lg:sticky lg:top-28">
        <Eyebrow>Questions</Eyebrow>
        <h2 className={`${h2} text-ink`}>Good to know</h2>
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
