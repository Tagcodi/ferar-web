import { ImageResponse } from "next/og";

export const alt = "Tolo: anything, across Addis. Fast.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share card for every page: the Tolo mark, the promise, and the lime dot from the logo. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#14112B", color: "#FFFFFF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <svg width="88" height="88" viewBox="0 0 1024 1024">
            <rect width="1024" height="1024" rx="228" fill="#5B3DF5" />
            <g fill="none" stroke="#FFFFFF" strokeWidth="124" strokeLinecap="round" strokeLinejoin="round">
              <path d="M396 236 V610 Q396 776 562 776 H598" />
              <path d="M278 432 H542" />
            </g>
            <circle cx="716" cy="432" r="84" fill="#C8F560" />
          </svg>
          Tolo
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02 }}>Anything, across Addis.</div>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, color: "#C8F560" }}>Fast.</div>
        </div>
        <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)" }}>Price first. Up to 6 drop-offs. Live to the door.</div>
      </div>
    ),
    size,
  );
}
