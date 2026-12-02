"use client";

import React, { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Extra delay in ms, for staggering siblings. */
  delay?: number;
  as?: "div" | "section" | "li";
};

/*
  Fades and lifts content in with GSAP the first time it scrolls into view.
  Also adds the `in` class, which CSS-driven extras (draw-path, stage-pop…)
  key off. With reduced motion it simply fades in via CSS.
*/
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 44 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.15,
            ease: "power3.out",
            delay: delay / 1000,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
              onEnter: () => setShown(true),
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => setShown(true));

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${shown ? "in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
