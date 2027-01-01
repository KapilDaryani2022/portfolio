import type { CSSProperties } from "react";

// A fixed layer behind the page content. The hero paints its own background
// over it, so it only shows through the sections below.

// Positions are percentages of the viewport.
const sparkles = [
  { top: "12%", left: "8%", size: 3, delay: "0s" },
  { top: "24%", left: "86%", size: 4, delay: "1.2s" },
  { top: "72%", left: "6%", size: 3, delay: "2.4s" },
  { top: "46%", left: "94%", size: 2, delay: "0.6s" },
  { top: "86%", left: "70%", size: 3, delay: "3.1s" },
  { top: "6%", left: "52%", size: 2, delay: "1.8s" },
  { top: "58%", left: "28%", size: 2, delay: "4s" },
  { top: "34%", left: "18%", size: 3, delay: "2.9s" },
  { top: "64%", left: "80%", size: 2, delay: "3.6s" },
];

const comets = [
  { top: "4%", left: "92%", duration: "9s", delay: "1s" },
  { top: "-6%", left: "62%", duration: "13s", delay: "5s" },
  { top: "30%", left: "106%", duration: "17s", delay: "9s" },
];

export default function SpaceBackdrop() {
  return (
    <div className="space-backdrop" aria-hidden="true">
      <span className="space-backdrop__stars" />
      <span className="nebula nebula--one" />
      <span className="nebula nebula--two" />

      <span className="planet">
        <span className="planet__ring" />
      </span>

      {sparkles.map((s, i) => (
        <span
          key={`sparkle-${i}`}
          className="sparkle"
          style={
            {
              top: s.top,
              left: s.left,
              "--size": `${s.size}px`,
              animationDelay: s.delay,
            } as CSSProperties
          }
        />
      ))}

      {comets.map((c, i) => (
        <span
          key={`comet-${i}`}
          className="comet"
          style={{
            top: c.top,
            left: c.left,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
        />
      ))}

      <span className="rocket">
        <svg viewBox="0 0 24 48" width="26" height="52">
          <defs>
            <linearGradient id="rocket-flame" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff6c8" />
              <stop offset="45%" stopColor="#ffa94d" />
              <stop offset="100%" stopColor="#ff5e3a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="rocket__flame"
            d="M9.5 33 Q12 47 14.5 33 Z"
            fill="url(#rocket-flame)"
          />
          <path d="M7 22 L2 34 L7 31 Z" fill="#34d0e8" />
          <path d="M17 22 L22 34 L17 31 Z" fill="#34d0e8" />
          <rect x="9" y="29.5" width="6" height="3.5" rx="1" fill="#6b7c93" />
          <path
            d="M12 2 C17 8 18 16 17 30 L7 30 C6 16 7 8 12 2 Z"
            fill="#e8f4ff"
          />
          <path d="M12 2 C14.5 5 15.8 8 16.4 11 L7.6 11 C8.2 8 9.5 5 12 2 Z" fill="#34d0e8" />
          <circle cx="12" cy="17" r="3" fill="#0e192d" stroke="#34d0e8" strokeWidth="1.2" />
        </svg>
      </span>
    </div>
  );
}
