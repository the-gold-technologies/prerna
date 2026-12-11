"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { useBooking } from "./BookingProvider";
import { Leaves } from "../shared/Ornaments";

/* What the report covers: the six Astrotherapy steps. */
const INSIDE = [
  ["Know Yourself", "your birth chart, Sun, Moon & Ascendant"],
  ["Know Your Patterns", "the emotions and choices that repeat"],
  ["Relationships", "how you connect, and why"],
  ["Strengths & Powers", "your natural talents and core numbers"],
  ["Life Direction", "timing for the big decisions ahead"],
  ["Conscious Living", "simple practices for presence and peace"],
];

/* The nine grahas, in weekday order. */
const GRAHAS = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"];

/*
 * South Indian chart: signs sit fixed around a 4×4 grid, centre left open.
 * [glyph, row, col, grahas]. Placements are illustrative only.
 * ︎ forces the text (not emoji) form of each zodiac glyph.
 */
const HOUSES: [string, number, number, string[]][] = [
  ["♓︎", 1, 1, []],
  ["♈︎", 1, 2, ["Su"]],
  ["♉︎", 1, 3, ["Mo"]],
  ["♊︎", 1, 4, []],
  ["♋︎", 2, 4, ["Ju"]],
  ["♌︎", 3, 4, ["Asc"]],
  ["♍︎", 4, 4, ["Ra"]],
  ["♎︎", 4, 3, []],
  ["♏︎", 4, 2, ["Ma", "Sa"]],
  ["♐︎", 4, 1, []],
  ["♑︎", 3, 1, ["Ke"]],
  ["♒︎", 2, 1, ["Me", "Ve"]],
];

const META = [
  ["Date", "DD · MM · YYYY"],
  ["Time", "HH : MM"],
  ["Place", "Your birthplace"],
];

/*
 * Homepage report section: step 2 of the main path. The Life Map card
 * beside the ₹499 automated personalised report offer.
 */
export default function Report() {
  const { openBooking } = useBooking();
  const router = useRouter();

  return (
    <section
      id="report"
      className="overflow-hidden bg-card py-24 lg:py-32 relative isolate"
    >
      <Leaves variant="diagonal" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        {/* Report card (left on desktop, below the copy on mobile) */}
        <Reveal className="order-2 min-w-0 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[26rem] pb-4 pt-6">
            {/* Pages stacked behind */}
            <div
              aria-hidden
              className="absolute inset-x-4 bottom-0 top-10 rotate-[-3.5deg] rounded-[26px] border border-line bg-sand sm:inset-x-6 sm:rotate-[-4deg]"
            />
            <div
              aria-hidden
              className="absolute inset-x-2 bottom-2 top-8 rotate-[2deg] rounded-[26px] border border-line bg-astro-soft sm:inset-x-3 sm:rotate-[2.5deg]"
            />

            <button
              onClick={() => router.push("/report")}
              aria-label="Your personalised report: see what is inside"
              className="group relative block w-full cursor-pointer rounded-[26px] border border-line bg-paper p-2.5 text-left shadow-[0_40px_80px_-40px_rgba(34,26,76,0.45)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_50px_90px_-40px_rgba(34,26,76,0.55)] sm:p-3"
            >
              {/* Inner gold frame, like a printed page */}
              <div className="rounded-[18px] border border-gold/35 px-4 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep sm:tracking-[0.28em]">
                      PRERNA · Personalised report
                    </p>
                    <p className="mt-1.5 font-display text-[1.65rem] leading-none text-ink sm:text-[2rem]">
                      Your Life Map
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 whitespace-nowrap rounded-full border border-line bg-card px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ink-3">
                    Rāśi · D1
                  </span>
                </div>

                {/* Birth details */}
                <dl className="mt-5 grid grid-cols-3 border-y border-line">
                  {META.map(([k, v], i) => (
                    <div
                      key={k}
                      className={`min-w-0 py-2.5 ${i > 0 ? "border-l border-line pl-2.5 sm:pl-3" : "pr-2"}`}
                    >
                      <dt className="text-[9px] uppercase tracking-[0.22em] text-ink-3">
                        {k}
                      </dt>
                      <dd className="mt-0.5 truncate text-[11px] text-ink-2 sm:text-[12px]">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* South Indian chart: gap-px over a gold base draws single hairlines */}
                <div
                  aria-hidden
                  className="mt-5 grid aspect-square grid-cols-4 grid-rows-4 gap-px overflow-hidden rounded-xl border border-gold/45 bg-gold/45"
                >
                  {HOUSES.map(([glyph, r, c, gs]) => (
                    <div
                      key={glyph}
                      style={{ gridRow: r, gridColumn: c }}
                      className="relative bg-card"
                    >
                      <span className="absolute left-1.5 top-1 text-[11px] leading-none text-gold/70">
                        {glyph}
                      </span>
                      <div className="flex h-full flex-wrap content-center items-center justify-center gap-x-1.5 pt-2">
                        {gs.map((g) =>
                          g === "Asc" ? (
                            <span
                              key={g}
                              className="font-display text-[15px] italic text-gold-deep"
                            >
                              Asc
                            </span>
                          ) : (
                            <span
                              key={g}
                              className="font-display text-[17px] font-medium text-astro"
                            >
                              {g}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Open centre */}
                  <div
                    style={{ gridRow: "2 / 4", gridColumn: "2 / 4" }}
                    className="relative flex flex-col items-center justify-center bg-paper text-center"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] text-gold/30 transition-transform duration-[2000ms] group-hover:rotate-45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.6"
                    >
                      <circle cx="50" cy="50" r="46" />
                      <circle cx="50" cy="50" r="34" strokeDasharray="1 3" />
                      {Array.from({ length: 12 }).map((_, i) => {
                        const a = (i * Math.PI) / 6;
                        return (
                          <line
                            key={i}
                            x1={Math.round((50 + Math.cos(a) * 34) * 100) / 100}
                            y1={Math.round((50 + Math.sin(a) * 34) * 100) / 100}
                            x2={Math.round((50 + Math.cos(a) * 46) * 100) / 100}
                            y2={Math.round((50 + Math.sin(a) * 46) * 100) / 100}
                          />
                        );
                      })}
                    </svg>
                    <span className="relative font-display text-lg italic text-ink">
                      Janma
                    </span>
                    <span className="relative mt-0.5 text-[9px] uppercase tracking-[0.3em] text-ink-3">
                      Kundali
                    </span>
                  </div>
                </div>

                {/* Graha strip */}
                <div className="mt-5 flex justify-between gap-1">
                  {GRAHAS.map((g) => (
                    <span
                      key={g}
                      className="grid h-6 w-6 place-items-center rounded-full border border-line bg-card font-display text-[11px] text-ink-2 transition group-hover:border-gold/50 sm:h-7 sm:w-7 sm:text-[12px]"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                {/* Footer bar */}
                <div className="mt-5 flex items-center justify-between gap-2 rounded-full bg-ink py-2.5 pl-4 pr-2 text-xs text-paper sm:pl-5 sm:pr-2.5 sm:text-sm">
                  See what&apos;s inside
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-ink transition group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>

            {/* Seal */}
            <div
              aria-hidden
              className="float absolute right-1 top-1 grid h-[74px] w-[74px] place-items-center rounded-full bg-ink text-center ring-4 ring-card sm:-right-7 sm:top-0 sm:h-[84px] sm:w-[84px]"
            >
              <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/50" />
              <span className="font-display text-[12px] leading-tight text-gold-bright sm:text-[13px]">
                ₹499
                <br />
                <span className="text-[9px] uppercase tracking-[0.18em] text-paper/70 sm:text-[10px]">
                  report
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Copy + birth details (right on desktop) */}
        <Reveal
          delay={120}
          className="order-1 min-w-0 lg:order-2 lg:col-span-7"
        >
          <p className="eyebrow-lotus text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep sm:tracking-[0.28em]">
            Step 2 <span className="text-gold">·</span> Understand
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-normal leading-[1.08] sm:mt-5 sm:text-5xl lg:text-[3.5rem]">
            Your personalised report: <em className="text-astro">the why</em>{" "}
            behind your snapshot.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-5 sm:text-lg">
            An automated, personalised report built from your birth details and
            name. It follows the six Astrotherapy steps in clear, simple
            language.
          </p>

          <ul className="mt-7 grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-2">
            {INSIDE.map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-soft text-ink">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                <span className="text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                  <span className="font-semibold text-ink">{title}</span>:{" "}
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openBooking()}
              className="group flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(34,26,76,0.6)] transition hover:bg-violet"
            >
              Get my report · ₹499
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <a
              href="#free-insight"
              className="text-sm font-semibold text-ink-2 underline-offset-4 hover:text-ink hover:underline"
            >
              Not ready? Start with the free snapshot
            </a>
          </div>

          <p className="mt-6 text-sm text-ink-3">
            Step 3 · Transform: want to go deeper?{" "}
            <button
              onClick={() => openBooking()}
              className="font-semibold text-ink underline underline-offset-4"
            >
              Book an optional 1-1 session
            </button>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
