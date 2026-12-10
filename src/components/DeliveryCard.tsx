"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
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

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const place = (t: number) => {
      const p = path.getPointAtLength(total * t);
      x.set(p.x);
      y.set(p.y);
    };
    if (reduce) return place(RIDER_AT);
    place(0);
    const run = animate(0, RIDER_AT, { delay: 1.1, duration: 2.4, ease, onUpdate: place });
    return () => run.stop();
  }, [reduce, x, y]);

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
          <path d={ROUTE} fill="none" stroke="#5B3DF5" strokeOpacity="0.14" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <motion.path
            ref={pathRef}
            d={ROUTE}
            fill="none"
            stroke="#5B3DF5"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
          />
          {/* pickup */}
          <circle cx="64" cy="236" r="9" fill="#FFFFFF" stroke="#14112B" strokeWidth="4" />
          {/* drop-off: the "o" from the logo */}
          <circle cx="340" cy="76" r="14" fill="#14112B" />
          <circle cx="340" cy="76" r="6" fill="#C8F560" />
          {/* rider */}
          <motion.g style={{ x, y }}>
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
            On the way to Piassa
          </div>
          <span className="text-xs text-mist">TL-4821</span>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">12 min</div>
            <div className="mt-2 text-sm text-mist">Arrives around 11:08</div>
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
