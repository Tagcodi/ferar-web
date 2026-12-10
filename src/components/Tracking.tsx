"use client";

import { AnimatePresence, motion, MotionValue, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, KeyRound, MapPin } from "lucide-react";
import { LiveDot } from "./Brand";
import { steps } from "./steps";


// Portrait street grid for the phone: Bole pickup (bottom left) to Piassa drop-off (top right).
const ROUTE = "M40 260 H94 Q110 260 110 244 V186 Q110 170 126 170 H174 Q190 170 190 154 V116 Q190 100 206 100 H234 Q250 100 250 84 V50";
const streets = ["M0 50 H300", "M0 100 H300", "M0 170 H300", "M0 260 H300", "M0 215 H150", "M40 0 V300", "M110 0 V300", "M190 0 V300", "M250 0 V300", "M150 170 V300"];

/** "How it works" told on a phone that stays pinned while the four steps scroll past. Static list for reduced motion. */
export function TrackingStory({ fallback }: { fallback: React.ReactNode }) {
  // server snapshot keeps hydration matching; the real preference applies right after
  const reduce = useSyncExternalStore(subscribeReduce, () => reduceQuery().matches, () => false);
  return reduce ? fallback : <Story />;
}

const reduceQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribeReduce(cb: () => void) {
  const q = reduceQuery();
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
}

function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length * 0.999))));

  return (
    <section ref={ref} id="how-it-works" className="relative h-[340vh]">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-6 sm:px-8 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-primary">How it works</p>
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[44px]">From pickup to door in four steps</h2>

            {/* desktop: the whole list, the current step lit */}
            <ol className="relative mt-12 hidden gap-8 lg:grid">
              <span aria-hidden className="absolute bottom-5 left-5 top-5 w-px bg-line-strong" />
              <motion.span aria-hidden style={{ scaleY: p }} className="absolute bottom-5 left-5 top-5 w-px origin-top bg-primary" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative grid grid-cols-[40px_1fr] gap-5">
                  <span
                    className={`grid size-10 place-items-center rounded-full border text-sm tabular-nums transition-colors duration-300 ${
                      i <= active ? "border-primary bg-primary text-white" : "border-line-strong bg-raised text-mist"
                    }`}
                  >
                    {i < active ? <Check size={16} strokeWidth={2} /> : i + 1}
                  </span>
                  <div className={`pt-2 transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-45"}`}>
                    <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-7 text-ink-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* phone sizes: only the current step */}
            <div className="mt-5 h-20 lg:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <p className="text-sm text-mist tabular-nums">Step {active + 1} of {steps.length}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{steps[active].title}</h3>
                  <p className="text-sm leading-6 text-ink-2">{steps[active].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <Phone p={p} active={active} />
        </div>
      </div>
    </section>
  );
}

function Phone({ p, active }: { p: MotionValue<number>; active: number }) {
  const pathRef = useRef<SVGPathElement>(null);
  const routeDrawn = useTransform(p, [0.04, 0.2], [0, 1]);
  const riderT = useTransform(p, [0.75, 0.96], [0, 1]);
  const riderIn = useTransform(p, [0.5, 0.58], [0, 1]);
  const dropScale = useTransform(p, [0.94, 1], [1, 2.2]);
  const dropGlow = useTransform(p, [0.94, 1], [0, 0.5]);
  const x = useMotionValue(40);
  const y = useMotionValue(260);
  const eta = useTransform(riderT, (v) => `${Math.max(1, Math.ceil(14 * (1 - v)))} min`);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const place = (v: number) => {
      const pt = path.getPointAtLength(total * v);
      x.set(pt.x);
      y.set(pt.y);
    };
    place(riderT.get());
    return riderT.on("change", place);
  }, [riderT, x, y]);

  return (
    <div className="mx-auto w-[min(300px,68vw)] lg:w-[340px]">
      <div className="rounded-[44px] bg-night p-2.5 shadow-[0_40px_80px_-32px_rgba(20,17,43,0.55)]">
        <div className="overflow-hidden rounded-[36px] bg-paper">
          <div className="relative">
            <svg viewBox="0 0 300 300" className="block h-auto w-full bg-sunk" aria-label="Map of a delivery from Bole to Piassa">
              <rect x="122" y="186" width="52" height="58" rx="8" fill="#E3E8D6" />
              <rect x="206" y="116" width="30" height="40" rx="6" fill="#E5E1D6" />
              <rect x="56" y="64" width="40" height="24" rx="6" fill="#E5E1D6" />
              <rect x="200" y="186" width="80" height="60" rx="8" fill="#E5E1D6" />
              <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
                {streets.map((d, i) => <path key={d} d={d} strokeWidth={i < 4 ? 12 : 7} />)}
              </g>
              <path ref={pathRef} d={ROUTE} fill="none" stroke="none" />
              <motion.path d={ROUTE} fill="none" stroke="#5B3DF5" strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: routeDrawn }} />
              <motion.path d={ROUTE} fill="none" stroke="#5B3DF5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: riderT }} />
              <circle cx="40" cy="260" r="8" fill="#FFFFFF" stroke="#14112B" strokeWidth="4" />
              <motion.circle cx="250" cy="50" r="14" fill="#C8F560" style={{ scale: dropScale, opacity: dropGlow }} />
              <circle cx="250" cy="50" r="13" fill="#14112B" />
              <circle cx="250" cy="50" r="5.5" fill="#C8F560" />
              <motion.g style={{ x, y, opacity: riderIn, scale: riderIn }}>
                <circle r="11" fill="#5B3DF5" stroke="#FFFFFF" strokeWidth="3.5" />
              </motion.g>
              <g fontSize="13" fontWeight="600" fill="#4A4760">
                <text x="20" y="288">Bole</text>
                <text x="210" y="30">Piassa</text>
              </g>
            </svg>
          </div>

          <div className="relative h-[168px] border-t border-line bg-raised px-5 py-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}>
                {active === 0 && (
                  <div className="grid gap-2.5">
                    <Row icon={<span className="size-2.5 rounded-full border-[3px] border-night" />} label="Pickup" value="Bole, Edna Mall" />
                    <Row icon={<span className="size-2.5 rounded-full bg-night ring-2 ring-lime" />} label="Drop-off" value="Piassa, Taitu Hotel" />
                    <Row icon={<MapPin size={14} strokeWidth={1.75} className="text-primary" />} label="What" value="Small package" />
                  </div>
                )}
                {active === 1 && (
                  <div>
                    <p className="text-xs text-mist">Price before you book</p>
                    <p className="mt-1 text-[32px] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">ETB 145</p>
                    <p className="mt-1.5 text-xs text-mist">Paid from your Tolo wallet</p>
                    <div className="mt-3 grid h-10 place-items-center rounded-[12px] bg-primary text-sm font-semibold text-white">Book delivery</div>
                  </div>
                )}
                {active === 2 && (
                  <div>
                    <p className="flex items-center gap-2 text-sm font-medium text-ink"><LiveDot /> Rider found</p>
                    <div className="mt-3 flex items-center gap-3 rounded-2xl bg-paper p-3">
                      <div className="grid size-10 place-items-center rounded-full bg-lavender text-sm font-semibold text-primary">DT</div>
                      <div>
                        <p className="text-sm font-medium text-ink">Dawit T.</p>
                        <p className="text-xs text-mist">Collecting at Edna Mall</p>
                      </div>
                    </div>
                  </div>
                )}
                {active === 3 && (
                  <div>
                    <p className="flex items-center gap-2 text-sm font-medium text-ink"><LiveDot /> On the way to Piassa</p>
                    <motion.p className="mt-2 text-[32px] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">{eta}</motion.p>
                    <div className="mt-3 flex items-center gap-2 rounded-[12px] bg-lavender px-3 py-2 text-sm text-ink">
                      <KeyRound size={14} strokeWidth={1.75} className="text-primary" /> Delivery code <span className="ml-auto font-semibold tracking-[0.2em] tabular-nums">4821</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[12px] bg-paper px-3 py-2.5">
      <span className="grid size-4 place-items-center">{icon}</span>
      <span className="text-xs text-mist">{label}</span>
      <span className="ml-auto text-sm font-medium text-ink">{value}</span>
    </div>
  );
}
