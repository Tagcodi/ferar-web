"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { LiveDot } from "./Brand";
import { ease } from "./Motion";

// Route through a stylised street grid: Bole pickup (bottom left) to Piassa drop-off (top right).
const ROUTE = "M64 236 H148 Q164 236 164 220 V164 Q164 148 180 148 H268 Q284 148 284 132 V92 Q284 76 300 76 H340";
const RIDER_AT = 0.62;

const streets = [
  "M0 236 H400", "M0 148 H400", "M0 76 H400", "M0 196 H120",
  "M164 0 V280", "M284 0 V280", "M64 0 V280", "M360 0 V280", "M220 148 V280",
];

export function DeliveryCard() {
  const reduce = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // 0 at pickup, 1 at the door; drives the rider, the travelled line, the ETA and the status
  const t = useMotionValue(0);
  const eta = useTransform(t, (v): string => (v >= 0.995 ? "Arrived" : `${Math.max(1, Math.ceil(14 * (1 - v)))} min`));
  const status = useTransform(t, (v): string => (v >= 0.995 ? "Delivered in Piassa" : "On the way to Piassa"));

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const place = (v: number) => {
      const p = path.getPointAtLength(total * v);
      x.set(p.x);
      y.set(p.y);
    };
    const off = t.on("change", place);
    if (reduce) {
      t.set(RIDER_AT);
      place(RIDER_AT);
      return off;
    }
    place(0);
    const run = animate(t, [0, 1, 1], { delay: 0.8, duration: 9, times: [0, 0.82, 1], ease: ["easeInOut", "linear"], repeat: Infinity });
    return () => {
      run.stop();
      off();
    };
  }, [reduce, t, x, y]);

  return (
    <div className="rounded-[28px] bg-raised p-3 shadow-[0_1px_0_rgba(20,17,43,0.04),0_24px_64px_-24px_rgba(20,17,43,0.28)] ring-1 ring-line">
      <div className="overflow-hidden rounded-[20px] bg-sunk">
        <svg viewBox="0 0 400 280" className="block h-auto w-full" aria-label="Map of the route from Bole to Piassa">
          <rect x="188" y="168" width="84" height="56" rx="8" fill="#E3E8D6" />
          <rect x="300" y="168" width="44" height="88" rx="8" fill="#E5E1D6" />
          <rect x="84" y="20" width="60" height="40" rx="8" fill="#E5E1D6" />
          <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
            {streets.map((d, i) => <path key={d} d={d} strokeWidth={i < 3 ? 14 : 8} />)}
          </g>
          <motion.path
            ref={pathRef}
            d={ROUTE}
            fill="none"
            stroke="#5B3DF5"
            strokeOpacity="0.22"
            strokeWidth="5"
            strokeDasharray="1 10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
          />
          {/* the part already ridden */}
          <motion.path d={ROUTE} fill="none" stroke="#5B3DF5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: t }} />
          {/* pickup */}
          <circle cx="64" cy="236" r="9" fill="#FFFFFF" stroke="#14112B" strokeWidth="4" />
          {/* drop-off: the "o" from the logo */}
          <circle cx="340" cy="76" r="14" fill="#14112B" />
          <circle cx="340" cy="76" r="6" fill="#C8F560" />
          {/* rider */}
          <motion.g style={{ x, y }}>
            {/* always rendered so server and client markup match; only the animation depends on reduced motion */}
            <motion.circle
              r="13"
              fill="#5B3DF5"
              initial={{ scale: 1, opacity: 0 }}
              animate={reduce ? { opacity: 0 } : { scale: [1, 2.4], opacity: [0.35, 0] }}
              transition={{ duration: 1.6, repeat: reduce ? 0 : Infinity, ease: "easeOut" }}
            />
            <circle r="13" fill="#5B3DF5" stroke="#FFFFFF" strokeWidth="4" />
          </motion.g>
          <g fontFamily="inherit" fontSize="14" fontWeight="500" fill="#4A4760">
            <text x="48" y="266">Bole</text>
            <text x="316" y="50">Piassa</text>
          </g>
        </svg>
      </div>

      <div className="px-3 pb-2 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <LiveDot />
            <motion.span>{status}</motion.span>
          </div>
          <span className="text-xs text-mist">TL-4821</span>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <motion.div className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">{eta}</motion.div>
            <div className="mt-2 text-sm text-mist">Live arrival time</div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-ink tabular-nums">ETB 145</div>
            <div className="mt-1 text-sm text-mist">Tolo wallet</div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-paper p-3">
          <div className="grid size-10 place-items-center rounded-full bg-lavender text-sm font-semibold text-primary">DT</div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-ink">Dawit T.</div>
            <div className="text-xs text-mist">Your Tolo rider · picked up 10:42</div>
          </div>
          <div className="flex items-center gap-1 text-xs text-mist">
            <Check size={16} strokeWidth={1.5} className="text-primary" />
            Code ready
          </div>
        </div>
      </div>
    </div>
  );
}
