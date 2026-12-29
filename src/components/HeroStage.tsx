"use client";

import { useEffect, useRef, useState } from "react";

/** The live 3D phone. `children` is the flat version: shown while it loads, without WebGL, and if the graphics context is lost. */
export function HeroStage({ children }: { children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let gone = false;
    let stop: (() => void) | undefined;
    import("./hero-scene")
      .then(({ startHero }) => (gone ? undefined : startHero(host.current!, () => setLive(false))))
      .then((end) => {
        if (gone) return end?.();
        stop = end;
        setLive(!!end);
      })
      .catch((error) => console.info("3D is off:", error?.message ?? error));
    return () => { gone = true; stop?.(); };
  }, []);

  return (
    <div data-3d={live ? "on" : "off"} className="relative h-[500px] sm:h-[600px] lg:absolute lg:inset-0 lg:h-auto">
      <div aria-hidden={live || undefined} className={`transition-opacity duration-500 ${live ? "opacity-0" : "opacity-100"}`}>{children}</div>
      <div ref={host} className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
