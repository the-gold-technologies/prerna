"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/* ------------------------------------------------------------------
   Home hero — cream sky, woman in profile with a deep-indigo zodiac
   halo, glowing lotus on dusk-lavender mist, stacked serif headline,
   indigo + outline pill buttons, and a round scroll-down button.
------------------------------------------------------------------- */

/* Small four-point gold sparkle */
function Sparkle({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`hero-sparkle twinkle absolute text-sparkle ${className}`}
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

const LINES = ["Discover.", "Understand.", "Transform."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);

        // Intro: background settles, headline lines rise out of their masks,
        // then the copy, buttons and scroll button follow.
        gsap.set(q("[data-hero-intro]"), { visibility: "visible" });
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(
          q(".hero-bg"),
          { scale: 1.18, duration: 2.4, ease: "power2.out" },
          0
        )
          .from(
            q(".hero-line"),
            { yPercent: 110, duration: 1.3, stagger: 0.12 },
            0.25
          )
          .from(
            q(".hero-fade"),
            { autoAlpha: 0, y: 26, duration: 1, stagger: 0.12 },
            0.85
          )
          .from(
            q(".hero-sparkle"),
            {
              scale: 0, // opacity is owned by the CSS twinkle
              duration: 0.8,
              stagger: 0.1,
              ease: "back.out(2)",
            },
            1
          )
          .from(
            q(".hero-scroll"),
            { autoAlpha: 0, duration: 0.8 }, // transform is owned by CSS float
            1.3
          );

        // Scroll away: copy drifts up and fades, background eases down.
        const st = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(q(".hero-copy"), {
          yPercent: -18,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: st,
        });
        gsap.fromTo(
          q(".hero-bg"),
          { yPercent: 0 },
          {
            yPercent: 8,
            ease: "none",
            immediateRender: false,
            scrollTrigger: st,
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate flex min-h-[700px] flex-col overflow-hidden bg-cream sm:min-h-[760px] lg:h-screen lg:max-h-[980px]"
    >
      {/* Background photo: woman in profile with zodiac halo & lotus on mist.
          The stage mirrors object-cover so the rotating chakra stays locked
          onto the wheel in the photo, behind the woman. */}
      <div className="hero-bg absolute inset-0 -z-20 overflow-hidden [container-type:size]">
        <div className="hero-stage">
          <Image
            src="/images/hero-prerna-bg2.jpg"
            alt="A woman with her eyes closed in quiet reflection, framed by a glowing zodiac wheel and a luminous lotus on mist"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <div className="hero-chakra" aria-hidden="true">
            <div className="hero-chakra-spin" />
          </div>
          {/* Woman cut-out sits above the spinning chakra */}
          <div className="hero-woman" aria-hidden="true" />
        </div>
      </div>

      {/* Subtle cream veil on narrow screens only for text legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream/90 via-cream/55 via-45% to-transparent lg:from-cream/25 lg:via-transparent" />
      {/* Soft top fade under the navigation */}
      <div className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-cream/70 to-transparent" />
      {/* Gentle bottom fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-cream/65 to-transparent" />

      {/* Gold sparkles */}
      <Sparkle className="left-[46%] bottom-[22%] h-4 w-4" delay={0.4} />
      <Sparkle className="right-[10%] bottom-[30%] h-3 w-3" delay={1.6} />
      <Sparkle
        className="left-[38%] top-[18%] hidden h-3 w-3 lg:block"
        delay={2.4}
      />
      <Sparkle
        className="right-[34%] top-[14%] hidden h-2.5 w-2.5 sm:block"
        delay={1}
      />

      {/* Content */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-start px-6 pb-32 pt-28 sm:px-8 sm:pb-32 sm:pt-32 lg:items-center lg:pb-24 lg:pt-32">
        <div className="hero-copy max-w-xl" data-hero-intro>
          <h1 className="font-display text-[2.65rem] font-normal leading-[1.02] tracking-[-0.01em] text-indigo sm:text-7xl lg:text-[5.6rem]">
            {LINES.map((line) => (
              <span
                key={line}
                className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
              >
                <span className="hero-line block">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-5 max-w-[16.5rem] text-[15px] leading-relaxed text-indigo/85 sm:mt-6 sm:max-w-md sm:text-[17px] lg:mt-8 lg:text-lg">
            A holistic journey of self-discovery through the wisdom of
            Astrology, the depth of Psychology and the light of Spirituality.
          </p>

          <div className="hero-fade mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 lg:mt-11">
            <Link
              href="/report"
              className="group inline-flex min-w-[14.5rem] items-center justify-center gap-2.5 rounded-full bg-indigo px-7 py-3.5 text-sm font-semibold text-cream shadow-[0_18px_40px_-18px_rgba(34,26,76,0.75)] transition hover:bg-violet sm:min-w-0 sm:px-8 sm:py-4 sm:text-base"
            >
              Begin Your Journey
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/service"
              className="inline-flex min-w-[14.5rem] items-center justify-center rounded-full border border-indigo/80 bg-cream/40 px-7 py-[13px] text-sm font-medium text-indigo backdrop-blur-sm transition hover:bg-cream/80 sm:min-w-0 sm:px-8 sm:py-[15px] sm:text-base"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll-down button */}
      <a
        href="#about"
        aria-label="Scroll down to learn about PRERNA"
        data-hero-intro
        className="hero-scroll float absolute bottom-6 left-1/2 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-cream/85 text-indigo shadow-[0_10px_30px_-12px_rgba(34,26,76,0.45)] ring-1 ring-white/70 backdrop-blur transition-colors hover:bg-cream"
      >
        <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
      </a>
    </section>
  );
}
