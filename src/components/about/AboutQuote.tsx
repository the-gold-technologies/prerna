"use client";

import React from "react";
import Reveal from "../home/Reveal";
import { LotusDivider, Sparkle4 } from "../shared/Ornaments";

export function AboutQuote() {
  return (
    <section className="relative overflow-hidden bg-ink bg-midnight py-20 text-paper lg:py-28">
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[22rem] leading-none text-gold/[0.07]"
      >
        &ldquo;
      </span>
      <Sparkle4 className="absolute left-[10%] top-[22%] h-3 w-3" />
      <Sparkle4
        className="absolute right-[12%] top-[30%] h-2.5 w-2.5"
        delay={1.4}
      />
      <Sparkle4
        className="absolute bottom-[20%] left-[22%] h-2 w-2"
        delay={2.2}
      />
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <LotusDivider onDark className="mb-8" />
        <p className="font-display text-3xl font-normal italic leading-snug sm:text-5xl">
          When you understand yourself, direction stops being something you
          search for.{" "}
          <span className="text-gold-bright">
            It becomes something you see.
          </span>
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-paper/50">
          PRERNA
        </p>
      </Reveal>
    </section>
  );
}

export default AboutQuote;
