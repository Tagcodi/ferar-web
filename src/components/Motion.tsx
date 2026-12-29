"use client";

import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease, duration: 0.45 }}>{children}</MotionConfig>;
}

/** Fades and rises a block once when it scrolls into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose words rise out of a mask one after another; the accent word comes last in Jacaranda. */
export function Headline({ text, accent, className = "" }: { text: string; accent: string; className?: string }) {
  const words = [...text.split(" ").map((w) => ({ w, a: false })), { w: accent, a: true }];
  return (
    <h1 className={className} aria-label={`${text} ${accent}`}>
      {words.map(({ w, a }, i) => (
        <span key={i} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.22em] -mb-[0.12em] align-top">
            <motion.span
              className={`inline-block ${a ? "text-primary" : ""}`}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.15 + i * 0.09, duration: 0.8 }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
}

/** Leans its content towards the mouse, like something held in the hand. Still for touch and reduced motion. */
export function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 120, damping: 16 });
  const y = useSpring(0, { stiffness: 120, damping: 16 });
  return (
    <motion.div
      className={className}
      style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set(-14 * ((e.clientY - b.top) / b.height - 0.5));
        y.set(18 * ((e.clientX - b.left) / b.width - 0.5));
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/** Thin Jacaranda bar along the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary" />;
}
