"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  Heart,
  Repeat,
  Sparkles,
  Star,
  Sun,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { ASTRO_STAGES, ASTRO_STEPS } from "@/data/astrotherapy";

/* One icon per step, in order. Copy lives in @/data/astrotherapy. */
const ICONS: LucideIcon[] = [UserRound, Repeat, Heart, Star, Compass, Sun];

const STAGES = ASTRO_STAGES;
const STEPS = ASTRO_STEPS.map((step, i) => ({ ...step, Icon: ICONS[i] }));

const STEP_MS = 6800;

export default function Journey() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // auto-advance through the six steps
  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setActive((n) => (n + 1) % STEPS.length),
      STEP_MS
    );
    return () => clearInterval(t);
  }, [paused]);

  const select = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  const s = STEPS[active];

  return (
    <section
      id="journey"
      className="py-24 lg:py-32"
      onMouseLeave={() => setPaused(false)}
    >
      {/* Header */}
      <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
          <Sparkles className="h-3.5 w-3.5" />
          Our signature approach
        </span>
        <h2 className="mt-6 font-display text-5xl font-normal leading-[1.02] sm:text-7xl">
          The <em>Astrotherapy</em> journey
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
          Three stages, three systems, six steps inward, blended into one
          unified framework.
        </p>
      </Reveal>

      {/* Three stages, each with its system and two steps */}
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-3">
        {STAGES.map((stage, si) => {
          const on = s.si === si;
          return (
            <Reveal key={stage.title} delay={si * 100}>
              <div
                className={`h-full rounded-[28px] border p-6 transition-all duration-500 sm:p-7 ${
                  on
                    ? "border-gold/50 bg-card shadow-[0_24px_50px_-30px_rgba(34,26,76,0.45)]"
                    : "border-line bg-paper"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                    Stage {si + 1}
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-ink-3">
                    {stage.pillar}
                  </p>
                </div>
                <h3 className="mt-3 font-display text-3xl leading-tight">
                  {stage.title}
                </h3>
                <p lang="hi" className="mt-1 text-lg text-gold-deep">
                  {stage.hindi}
                </p>
                <p className="mt-4 text-sm text-ink-2">
                  <span className="font-semibold text-ink">{stage.system}</span>
                  {" · "}
                  {stage.idea}
                </p>

                <div
                  role="tablist"
                  aria-label={`${stage.title} steps`}
                  className="mt-5 grid gap-2"
                >
                  {stage.steps.map((step, k) => {
                    const i = si * 2 + k;
                    const sel = active === i;
                    const StepIcon = ICONS[i];
                    return (
                      <button
                        key={step.title}
                        role="tab"
                        aria-selected={sel}
                        aria-controls="journey-panel"
                        onClick={() => select(i)}
                        className={`group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition ${
                          sel
                            ? "border-ink bg-ink text-paper"
                            : "border-line bg-card text-ink-2 hover:border-gold/60 hover:text-ink"
                        }`}
                      >
                        <span
                          className={`font-display text-sm ${sel ? "text-gold-soft" : "text-gold-deep"}`}
                        >
                          0{i + 1}
                        </span>
                        <StepIcon
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.6}
                        />
                        <span className="font-display text-lg leading-tight">
                          {step.title}
                        </span>
                        {sel && !paused && (
                          <span
                            key={active}
                            aria-hidden
                            className="stage-progress absolute bottom-0 left-0 h-0.5 bg-gold-soft"
                            style={{ animationDuration: `${STEP_MS}ms` }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Detail card: full photo with the step text over it */}
      <div className="mt-10 px-3 sm:px-5">
        <Reveal
          delay={150}
          className="mx-auto max-w-[1400px] rounded-[36px] border border-gold/25 bg-card p-2.5 shadow-[0_40px_90px_-50px_rgba(34,26,76,0.35)] sm:rounded-[48px] sm:p-3.5"
        >
          <div className="relative min-h-[560px] overflow-hidden rounded-[28px] bg-sand sm:aspect-[21/9] sm:min-h-[520px] sm:rounded-[38px]">
            {STEPS.map((st, i) => (
              <Image
                key={st.img}
                src={st.img}
                alt={i === active ? st.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 1400px) 1400px, 100vw"
                className={`object-cover transition-all duration-[1400ms] ease-out ${
                  i === active
                    ? "scale-100 opacity-100"
                    : "scale-[1.05] opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/10 sm:bg-gradient-to-r sm:from-ink/85 sm:via-ink/45 sm:to-transparent" />

            {/* big step number */}
            <span
              aria-hidden
              className="absolute right-6 top-4 font-display text-8xl leading-none text-paper/25 sm:right-10 sm:top-6 sm:text-[9rem]"
            >
              0{active + 1}
            </span>

            <div
              id="journey-panel"
              role="tabpanel"
              className="on-dark absolute inset-0 flex flex-col justify-end p-7 text-paper sm:p-12 lg:p-16"
            >
              <div key={active} className="rise max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">
                  Step {active + 1} of {STEPS.length} · {s.stage.title} ·{" "}
                  {s.stage.system}
                </p>
                <h3 className="mt-3 flex items-center gap-3 font-display text-4xl leading-tight sm:text-6xl">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-soft text-ink">
                    <s.Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  {s.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-paper/85 sm:text-xl">
                  {s.text}
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#free-insight"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-soft px-7 py-4 font-semibold text-ink transition hover:bg-paper"
                >
                  Start with your free snapshot
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* The framework in one line */}
      <Reveal className="mx-auto mt-14 max-w-4xl px-5 text-center sm:px-8">
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          {[
            ["3 pillars", "Purpose · Presence · Peace"],
            [
              "3 stages",
              "Self-Awareness · Self-Realisation · Self-Actualisation",
            ],
            ["3 systems", "Astrology · Psychology · Spirituality"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-2xl border border-line bg-paper px-4 py-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                {k}
              </dt>
              <dd className="mt-1.5 text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm uppercase tracking-[0.28em] text-ink-3">
          One unified framework
        </p>
        <p className="mt-2 font-display text-4xl tracking-[0.12em] text-indigo sm:text-5xl">
          ASTROTHERAPY
        </p>
      </Reveal>
    </section>
  );
}
