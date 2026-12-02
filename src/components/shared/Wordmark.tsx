"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Full-width brand name used as a light watermark behind the footer.
 * - Font size is measured so the name fits its column edge to edge at any width.
 * - Letters rise in, scrubbed to scroll, as the footer comes into view and land
 *   on the baseline exactly when the page reaches its end.
 * - Colour comes from the parent (set it with a text-* class via `className`).
 */
export default function Wordmark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const letters = text.split("");

  // Fit to width
  useLayoutEffect(() => {
    const box = root.current;
    const p = line.current;
    if (!box || !p) return;
    const fit = () => {
      p.style.fontSize = "100px";
      // offsetWidth = the letters' advance widths, so the first and last letters
      // land on the box edges (the per-letter paint padding is ignored)
      const w = p.offsetWidth;
      if (w) p.style.fontSize = `${(100 * box.clientWidth) / w}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".wm-letter", {
          yPercent: 70,
          opacity: 0,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            // finish exactly at the page's max scroll so every letter lands
            // on the baseline (with "bottom bottom" the last ones could stop short)
            end: "max",
            scrub: 0.8,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      // clip only the bottom (letters rise in from below); side overhangs may show
      className={`pointer-events-none select-none [clip-path:inset(-50%_-50vw_0_-50vw)] ${className}`}
    >
      <p
        ref={line}
        className="-ml-[0.03em] flex w-max whitespace-nowrap font-display text-[30vw] font-light leading-[0.78] tracking-[0.01em]"
      >
        {letters.map((ch, i) => (
          <span key={i} className="wm-letter inline-block">
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
    </div>
  );
}
