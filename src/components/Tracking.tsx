"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { DeepPhone } from "./AppPhone";
import { steps } from "./steps";

// one real app screen per step
const stepScreens = ["route", "price", "rider", "code"] as const;
// how the phone is held at each step, and the detail of that screen that lifts off the glass
const poses = ["rotateX(8deg) rotateY(-20deg) rotateZ(2deg)", "rotateX(6deg) rotateY(18deg) rotateZ(-2deg)", "rotateX(10deg) rotateY(-16deg) rotateZ(3deg)", "rotateX(4deg) rotateY(14deg) rotateZ(-1deg)"];
const callouts = [
  { big: "7.1 km", small: "Edna Mall to Taitu Hotel", place: "-left-[16%] top-[36%] bg-raised text-ink" },
  { big: "145 ETB", small: "Small, up to 2 kg", place: "-right-[14%] top-[27%] bg-lime text-ink" },
  { big: "2 min", small: "Rider heading to pickup", place: "-left-[16%] top-[30%] bg-lime text-ink" },
  { big: "6 min", small: "Arriving, 5.2 km away", place: "-right-[14%] top-[21%] bg-primary text-white" },
];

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
            <h2 className="mt-3 text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-ink sm:text-[52px]">From pickup to door in four steps</h2>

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
            <div className="relative z-10 mt-5 h-20 lg:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <p className="text-sm text-mist tabular-nums">Step {active + 1} of {steps.length}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{steps[active].title}</h3>
                  <p className="text-sm leading-6 text-ink-2">{steps[active].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[min(150%,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender" />
            <DeepPhone screens={stepScreens} active={active} rotate={poses[active]} className="relative mx-auto w-[min(280px,60vw,calc((100svh-22rem)*0.45))] lg:w-[min(330px,calc((100svh-9rem)*0.45))]">
              {callouts.map((c, i) => (
                <div
                  key={c.big}
                  aria-hidden
                  className={`absolute rounded-[18px] px-4 py-3 shadow-[0_24px_40px_-16px_rgba(20,17,43,0.45)] transition-[transform,opacity] duration-700 ease-brand lg:px-5 lg:py-4 ${c.place}`}
                  style={{ transform: `translateZ(${i === active ? 80 : 10}px)`, opacity: i === active ? 1 : 0 }}
                >
                  <p className="text-xl font-bold leading-none tracking-[-0.02em] tabular-nums lg:text-[28px]">{c.big}</p>
                  <p className="mt-1 whitespace-nowrap text-xs font-medium lg:text-sm">{c.small}</p>
                </div>
              ))}
            </DeepPhone>
          </div>
        </div>
      </div>
    </section>
  );
}
