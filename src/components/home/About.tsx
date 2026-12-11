import React, { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Brain } from "lucide-react";
import { LogoMark } from "./art";
import Reveal from "./Reveal";

/* Celestial 4-point star with diagonal rays for Astrology */
function AstrologyStar({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Main 4-point star */}
      <path d="M18 4 C19.2 13.5 22.5 16.8 32 18 C22.5 19.2 19.2 22.5 18 32 C16.8 22.5 13.5 19.2 4 18 C13.5 16.8 16.8 13.5 18 4 Z" />
      {/* Subtle diagonal rays */}
      <path d="M10.5 10.5 L14.5 14.5" strokeOpacity=".75" />
      <path d="M25.5 10.5 L21.5 14.5" strokeOpacity=".75" />
      <path d="M10.5 25.5 L14.5 21.5" strokeOpacity=".75" />
      <path d="M25.5 25.5 L21.5 21.5" strokeOpacity=".75" />
    </svg>
  );
}

/* Delicate watercolor-style botanical branch in muted lavender & peach-gold */
function BotanicalBranch({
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

function FounderBlock({ className = "" }: { className?: string }) {
  return (
    <Reveal delay={180} className={className}>
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full shadow-[0_14px_30px_-12px_rgba(34,26,76,0.35)] ring-4 ring-white/80 sm:h-28 sm:w-28">
        <Image
          src="/images/founder-rhea.jpg"
          alt="Dr. Rhea Sharma, Founder of PRERNA"
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>
      <div className="text-left">
        <p className="text-sm italic text-ink-2">With love and purpose,</p>
        <p className="mt-0.5 text-lg font-bold text-indigo sm:text-xl">
          Dr. Rhea Sharma
        </p>
        <p className="text-sm text-ink-2">Founder, PRERNA</p>
        <Link
          href="/about"
          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo transition hover:text-gold-deep"
        >
          Know More
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
}

/* Soft curved wave lines along the bottom edge */
function BottomWaves() {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 72 C320 28, 620 96, 980 56 C1200 32, 1340 58, 1440 44"
        stroke="#d8c0ad"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M0 94 C380 54, 740 112, 1100 72 C1280 52, 1380 78, 1440 68"
        stroke="#e4cfc0"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-gradient-to-b from-cream via-[#fdf6ec] to-[#f9ebe2] py-20 sm:py-24 lg:py-32"
    >
      {/* Botanical leaf accents */}
      {/* Desktop: tucked into the gutter so they never sit behind the copy or the Venn */}
      <BotanicalBranch className="absolute -left-5 top-[42%] w-24 opacity-85 sm:-left-3 sm:w-32 lg:-left-12 lg:top-[10%] lg:w-28 lg:opacity-60 min-[87.5rem]:-left-2 min-[87.5rem]:w-36 min-[87.5rem]:opacity-85" />
      <BotanicalBranch
        flip
        className="absolute -right-5 top-[38%] w-24 opacity-85 sm:-right-3 sm:w-32 lg:-right-12 lg:top-[8%] lg:w-28 lg:opacity-60 min-[87.5rem]:-right-2 min-[87.5rem]:w-36 min-[87.5rem]:opacity-85"
      />
      <BotanicalBranch className="absolute -left-4 -bottom-6 w-20 opacity-65 sm:w-28" />
      <BotanicalBranch
        flip
        className="absolute -right-4 -bottom-6 w-20 opacity-65 sm:w-28"
      />

      {/* Soft wave lines along bottom */}
      <BottomWaves />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-12 xl:gap-16">
          {/* Left / Top: Heading, Copy & Founder */}
          <div className="text-center lg:text-left">
            <Reveal>
              <h2 className="font-display text-[2.65rem] font-normal leading-[1.08] tracking-tight text-indigo sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
                About PRERNA
              </h2>

              <p className="mt-4 text-lg font-semibold leading-snug text-indigo sm:text-xl lg:mt-5 xl:text-[1.375rem]">
                Why we exist.
                <br />A space for self-discovery and conscious living.
              </p>

              <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-ink-2 sm:text-[17px] lg:mx-0 lg:mt-6 xl:text-lg xl:leading-[1.75]">
                So many of us move through life without pausing to ask who we
                really are, why the same patterns keep returning, and what we
                are truly here to do. PRERNA — meaning <em>inspiration</em> —
                was created to be that pause.
              </p>

              <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-ink-2 sm:text-[17px] lg:mx-0 xl:text-lg xl:leading-[1.75]">
                Through our signature approach,{" "}
                <strong className="font-semibold text-indigo">
                  Astro-Therapy
                </strong>
                , we bring together the wisdom of Vedic Astrology, the depth of
                Psychology and the light of Spirituality — so you can know
                yourself, understand the why, and live your purpose with
                presence and peace.
              </p>
            </Reveal>

            {/* Founder block — appears below Venn on mobile, below text on desktop */}
            <FounderBlock className="mt-10 hidden max-w-lg items-center gap-6 border-t border-[#e6d2bf] pt-8 lg:flex xl:mt-12 xl:pt-10" />
          </div>

          {/* Right / Middle: 3-Circle Luminous Venn Diagram */}
          <Reveal delay={120} className="flex justify-center lg:justify-end">
            <div className="relative h-[300px] w-[320px] sm:h-[360px] sm:w-[390px] lg:h-[390px] lg:w-[420px] xl:h-[450px] xl:w-[490px]">
              {/* Top circle: Astrology */}
              <div className="absolute left-1/2 top-0 flex h-[170px] w-[170px] -translate-x-1/2 flex-col items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_50%_40%,rgba(255,250,244,0.9),rgba(244,218,195,0.45))] pb-4 shadow-[0_16px_40px_-20px_rgba(34,26,76,0.2)] ring-1 ring-[#e2cab5]/40 backdrop-blur-[2px] sm:h-[204px] sm:w-[204px] lg:h-[220px] lg:w-[220px] xl:h-[255px] xl:w-[255px]">
                <AstrologyStar className="h-8 w-8 text-indigo sm:h-9 sm:w-9 xl:h-10 xl:w-10" />
                <span className="mt-2 font-display text-xl font-medium text-indigo sm:text-2xl xl:text-[1.75rem]">
                  Astrology
                </span>
              </div>

              {/* Bottom-left circle: Psychology */}
              <div className="absolute bottom-0 left-0 flex h-[170px] w-[170px] flex-col items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_45%_55%,rgba(255,250,244,0.9),rgba(244,218,195,0.45))] pr-2 pt-3 shadow-[0_16px_40px_-20px_rgba(34,26,76,0.2)] ring-1 ring-[#e2cab5]/40 backdrop-blur-[2px] sm:h-[204px] sm:w-[204px] lg:h-[220px] lg:w-[220px] xl:h-[255px] xl:w-[255px]">
                <Brain
                  className="h-8 w-8 text-indigo sm:h-9 sm:w-9 xl:h-10 xl:w-10"
                  strokeWidth={1.35}
                />
                <span className="mt-2 font-display text-xl font-medium text-indigo sm:text-2xl xl:text-[1.75rem]">
                  Psychology
                </span>
              </div>

              {/* Bottom-right circle: Spirituality */}
              <div className="absolute bottom-0 right-0 flex h-[170px] w-[170px] flex-col items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_55%_55%,rgba(255,250,244,0.9),rgba(244,218,195,0.45))] pl-2 pt-3 shadow-[0_16px_40px_-20px_rgba(34,26,76,0.2)] ring-1 ring-[#e2cab5]/40 backdrop-blur-[2px] sm:h-[204px] sm:w-[204px] lg:h-[220px] lg:w-[220px] xl:h-[255px] xl:w-[255px]">
                <LogoMark className="h-8 w-8 text-indigo sm:h-9 sm:w-9 xl:h-10 xl:w-10" />
                <span className="mt-2 font-display text-xl font-medium text-indigo sm:text-2xl xl:text-[1.75rem]">
                  Spirituality
                </span>
              </div>

              {/* Luminous PRERNA center intersection */}
              <div className="pointer-events-none absolute left-1/2 top-[56%] flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(255,250,242,0.95)_0%,rgba(244,203,159,0.55)_42%,transparent_72%)] sm:h-32 sm:w-32 xl:h-36 xl:w-36">
                <span className="font-display text-lg font-semibold tracking-[0.14em] text-indigo sm:text-xl xl:text-2xl">
                  PRERNA
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mobile/Tablet Founder block (below Venn diagram, matching mockup) */}
        <FounderBlock className="mt-12 flex items-center justify-center gap-5 sm:gap-7 lg:hidden" />
      </div>
    </section>
  );
}
