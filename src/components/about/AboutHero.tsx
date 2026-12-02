"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { useBooking } from "../home/BookingProvider";
import VedicChakra, { Sparkle } from "../home/VedicChakra";
import { Leaves } from "../shared/Ornaments";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep eyebrow-lotus";

export function AboutHero() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-dawn-wash relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 isolate">
      <Leaves variant="bottom" />
      {/* soft background wash, matching the hero palette */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-blush/80 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-glow/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: editorial headline & story introduction */}
          <div className="rise lg:col-span-7 lg:pt-8">
            <p className={eyebrow}>About PRERNA</p>
            <h1 className="mt-6 font-display text-[3.4rem] font-normal leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.2rem]">
              Purpose, peace &
              <br />
              <em className="font-normal text-gold-deep">inner inspiration.</em>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">Prerna</span> (प्रेरणा) is
              the Sanskrit word for <em>inspiration</em>: the quiet push towards
              your own direction. We unite Astrology, Psychology and
              Spirituality into one clear, connected view of you.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#story"
                className="group flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(34,26,76,0.6)] transition hover:bg-violet"
              >
                Get to know us
                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => openBooking()}
                className="rounded-full border border-indigo/70 bg-cream/40 backdrop-blur-sm px-7 py-4 font-medium text-indigo transition hover:bg-cream/80"
              >
                Book a session
              </button>
            </div>
          </div>

          {/* Right Column: tall arched portrait with VedicChakra and quote card */}
          <div
            className="rise relative lg:col-span-5"
            style={{ animationDelay: "120ms" }}
          >
            <VedicChakra className="pointer-events-none absolute -right-24 -top-16 h-[520px] w-[520px] text-gold opacity-30" />
            <div className="arch relative ml-auto aspect-[3/4] w-full max-w-[440px] ring-4 ring-white/70 shadow-2xl">
              <Image
                src="/images/about-hero.jpg"
                alt="A person standing on a sunlit mountain peak gazing across majestic valleys, representing inner inspiration and perspective"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -left-2 bottom-2 max-w-[270px] rounded-3xl border border-white/70 bg-cream/85 p-5 shadow-xl backdrop-blur-md sm:-left-10">
              <p className="font-display text-xl italic leading-snug text-ink">
                &ldquo;The quiet push that moves you toward your own
                direction.&rdquo;
              </p>
            </div>
            <Sparkle className="twinkle absolute right-4 top-6 h-6 w-6 text-sparkle" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
