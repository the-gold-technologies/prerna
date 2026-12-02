/* ------------------------------------------------------------------
   Decorative ornaments from the PRERNA mockups: thin watercolour leaf
   branches, the lotus line-mark with gold sparkles, and a lotus divider.
   Everything here is aria-hidden and pointer-events-none.
------------------------------------------------------------------- */

import React, { useId } from "react";
import { LogoMark } from "../home/art";

/* Delicate watercolor-style botanical branch in muted lavender & peach-gold */
export function BotanicalBranch({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const gid = `leaf-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 140 220"
      className={`pointer-events-none select-none ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9a87e" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#f2d5bc" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8e7fae" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* Main curving stem */}
      <path
        d="M8 212 C26 160, 44 106, 68 38"
        stroke="#7d6e8d"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Leaves along stem */}
      {[
        "M21 174 C36 164, 58 163, 72 172 C56 184, 34 184, 21 174 Z",
        "M30 148 C18 134, 12 118, 16 102 C28 114, 34 130, 30 148 Z",
        "M36 135 C52 122, 76 118, 94 125 C76 140, 54 143, 36 135 Z",
        "M45 106 C32 90, 26 72, 32 54 C46 68, 52 86, 45 106 Z",
        "M52 92 C70 80, 92 78, 108 86 C90 100, 68 102, 52 92 Z",
        "M60 62 C50 44, 52 26, 62 10 C70 28, 70 46, 60 62 Z",
        "M65 54 C80 42, 98 38, 114 44 C98 58, 80 62, 65 54 Z",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill={`url(#${gid})`}
          stroke="#8b768f"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/* Four-point gold sparkle */
export function Sparkle4({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`twinkle pointer-events-none text-sparkle ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <path
        d="M10 0 C10.8 6.5 13.5 9.2 20 10 C13.5 10.8 10.8 13.5 10 20 C9.2 13.5 6.5 10.8 0 10 C6.5 9.2 9.2 6.5 10 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Leaf branches tucked into the corners of a section.
   The parent needs `relative isolate overflow-hidden`. */
export function Leaves({
  variant = "bottom",
}: {
  variant?: "bottom" | "top" | "diagonal";
}) {
  const base = "absolute -z-10 w-20 opacity-60 sm:w-28 lg:w-32";
  if (variant === "top")
    return (
      <>
        <BotanicalBranch className={`${base} -left-4 -top-4 rotate-180`} flip />
        <BotanicalBranch className={`${base} -right-4 -top-4 rotate-180`} />
      </>
    );
  if (variant === "diagonal")
    return (
      <>
        <BotanicalBranch className={`${base} -bottom-6 -left-4`} />
        <BotanicalBranch className={`${base} -right-4 -top-4 rotate-180`} />
      </>
    );
  return (
    <>
      <BotanicalBranch className={`${base} -bottom-6 -left-4`} />
      <BotanicalBranch className={`${base} -bottom-6 -right-4`} flip />
    </>
  );
}

/* Gold hairline — lotus — gold hairline */
export function LotusDivider({
  className = "",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const line = onDark ? "to-sparkle/60" : "to-gold/60";
  return (
    <div
      className={`pointer-events-none flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px w-16 bg-gradient-to-r from-transparent sm:w-24 ${line}`}
      />
      <LogoMark
        className={`h-9 w-9 ${onDark ? "text-sparkle" : "text-gold"}`}
      />
      <span
        className={`h-px w-16 bg-gradient-to-l from-transparent sm:w-24 ${line}`}
      />
    </div>
  );
}

/* Lotus line-drawing with gold sparkles, as at the foot of the mobile menu */
export function LotusSparkles({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none relative mx-auto h-24 w-48 ${className}`}
      aria-hidden="true"
    >
      <Sparkle4 className="absolute left-4 top-8 h-4 w-4" />
      <Sparkle4
        className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2"
        delay={1.2}
      />
      <Sparkle4 className="absolute right-4 top-8 h-4 w-4" delay={0.6} />
      <LogoMark className="absolute bottom-0 left-1/2 h-16 w-16 -translate-x-1/2 text-lavender/70" />
    </div>
  );
}
