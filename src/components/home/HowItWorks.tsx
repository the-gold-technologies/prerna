import React from "react";
import Image from "next/image";
import { Sparkles, CalendarHeart, ScrollText } from "lucide-react";
import Reveal from "./Reveal";
import { Leaves } from "../shared/Ornaments";

const STEPS = [
  {
    Icon: Sparkles,
    title: "Discover",
    tag: "Free snapshot",
    text: "Share your birth details and instantly receive your snapshot — your cosmic identity and core numbers, ready to save or share.",
  },
  {
    Icon: ScrollText,
    title: "Understand",
    tag: "Personalised report · ₹499",
    text: "Go deeper with an automated personalised report that explains your patterns, strengths and life direction in clear, simple language.",
  },
  {
    Icon: CalendarHeart,
    title: "Transform",
    tag: "Optional 1-1 session",
    text: "When you're ready, book a private session with an expert to turn your insights into lasting change.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-card relative isolate overflow-hidden">
      <Leaves variant="top" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep eyebrow-lotus">
            How it works
          </p>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[1.05] sm:text-5xl lg:text-6xl">
            From a question to <em className="text-psych">clarity</em>, in three
            steps.
          </h2>
          <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-[28px] lg:block">
            <Image
              src="/images/journaling.jpg"
              alt="A fountain pen writing reflective notes in a journal"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <ol className="space-y-4">
          {STEPS.map(({ Icon, title, tag, text }, i) => (
            <Reveal as="li" key={title} delay={i * 120}>
              <div className="flex gap-4 rounded-3xl border border-line bg-paper p-5 sm:gap-7 sm:p-8">
                <div className="flex shrink-0 flex-col items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold-soft sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.6} />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base text-gold-deep sm:text-lg">
                    Step {i + 1} · {tag}
                  </p>
                  <h3 className="font-display text-2xl leading-tight sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-base">
                    {text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
