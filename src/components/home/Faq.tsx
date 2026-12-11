"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { Leaves } from "../shared/Ornaments";

const FAQS = [
  {
    q: "Is the snapshot really free?",
    a: "Yes. Your snapshot (cosmic identity and core numbers) is completely free. You only pay if you choose the personalised report (₹499) or an optional 1-1 session.",
  },
  {
    q: "Why do you ask for my birth time and place?",
    a: "Vedic astrology calculates your birth chart from the exact moment and location you were born. Every field is optional, but the more accurate these details are, the more precise your snapshot and report will be.",
  },
  {
    q: "Do I need to believe in astrology to benefit?",
    a: "Not at all. Many people come to PRERNA for counselling or mindfulness alone. Each system stands on its own, and you choose the guidance that feels right for you.",
  },
  {
    q: "Is astrology a replacement for therapy or medical care?",
    a: "No. PRERNA offers guidance and support for self-understanding. If you are facing a medical or mental-health emergency, please contact a qualified professional or local emergency services.",
  },
  {
    q: "How do the 1-1 consultations work?",
    a: "Choose the type of guidance and the life area you want to focus on, pick a preferred date, and we'll confirm a private consultation call with the right astrologer or counsellor.",
  },
  {
    q: "Is my personal information kept private?",
    a: "Yes. Your details and everything you share in a session are treated as strictly confidential and are only used to prepare your insights and guidance.",
  },
];

export default function Faq({
  showWriteToUs = true,
}: {
  showWriteToUs?: boolean;
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32 relative isolate overflow-clip"
    >
      <Leaves variant="bottom" />
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-start">
        {/* Sticky Left Column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep eyebrow-lotus">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-5xl font-normal leading-[1.05] sm:text-6xl">
              Questions, <em className="text-astro">answered.</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-2">
              Everything you might want to know before beginning.
              {showWriteToUs && (
                <>
                  {" "}
                  Can&apos;t find your answer?{" "}
                  <Link
                    href="/contact#contact"
                    className="font-semibold text-ink underline decoration-gold underline-offset-4"
                  >
                    Write to us
                  </Link>
                  .
                </>
              )}
            </p>
          </Reveal>
        </div>

        {/* Right Column: Smooth Animated Accordion */}
        <Reveal delay={120}>
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((f, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={f.q} className="py-2">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left font-display text-2xl leading-snug transition-colors hover:text-gold-deep"
                  >
                    <span>{f.q}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-ink text-paper border-ink"
                          : "bg-transparent text-ink hover:border-gold hover:text-gold"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-5 pr-12 leading-relaxed text-ink-2">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
