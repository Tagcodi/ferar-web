import Image from "next/image";

/** Real screens of the Tolo app, saved in public/app at 780 x 1688. */
export const appScreens = {
  home: { src: "/app/home.webp", alt: "Tolo app home screen with a delivery in transit" },
  route: { src: "/app/route.webp", alt: "Tolo app with the route from Edna Mall to Taitu Hotel and its price, 145 ETB" },
  price: { src: "/app/price.webp", alt: "Tolo app package details with a price for each size" },
  rider: { src: "/app/rider.webp", alt: "Tolo app showing the matched rider two minutes from the pickup" },
  track: { src: "/app/track.webp", alt: "Tolo app following a rider live on the map of Addis Ababa" },
  code: { src: "/app/code.webp", alt: "Tolo app with the live arrival time and the delivery code" },
} as const;

export type AppScreen = keyof typeof appScreens;

/** A phone showing one app screen. Pass several to fade between them; `active` picks the one on show. */
export function AppPhone({ screens, active = 0, className = "", eager = false }: { screens: readonly AppScreen[]; active?: number; className?: string; eager?: boolean }) {
  return (
    <div className={`rounded-[14.5%/7%] bg-night p-[2.6%] shadow-[0_40px_80px_-32px_rgba(20,17,43,0.55)] ring-1 ring-white/10 ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[12.5%/5.8%] bg-paper">
        {screens.map((s, i) => (
          <Image
            key={s}
            src={appScreens[s].src}
            alt={i === active ? appScreens[s].alt : ""}
            aria-hidden={i !== active}
            fill
            sizes="340px"
            loading={eager ? "eager" : "lazy"}
            className={`object-cover transition-opacity duration-500 ease-brand ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}

/** The same phone with a real side to it, turned in space. `rotate` is any CSS rotation; children float above the glass. */
export function DeepPhone({ rotate, className = "", children, ...phone }: { screens: readonly AppScreen[]; active?: number; rotate: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`[perspective:1400px] ${className}`}>
      <div className="relative transition-transform duration-[900ms] ease-brand [transform-style:preserve-3d]" style={{ transform: rotate }}>
        {[-24, -20, -16, -12, -8, -4].map((z) => (
          <div key={z} aria-hidden className={`absolute inset-0 rounded-[14.5%/7%] ${z === -24 ? "bg-night shadow-[0_60px_90px_-20px_rgba(20,17,43,0.55)]" : "bg-[#3a3458]"}`} style={{ transform: `translateZ(${z}px)` }} />
        ))}
        <AppPhone {...phone} />
        {children}
      </div>
    </div>
  );
}
