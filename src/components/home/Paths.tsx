import React from "react";
import Image from "next/image";
import Link from "../shared/SmartLink";
import { ArrowRight } from "lucide-react";
import { ZodiacWheel, MindRipples, Lotus } from "./art";
import Reveal from "./Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Astrology & AstroTherapy",
    text: "Explore your birth chart, uncover key planetary themes, and find clear timing for your journey.",
    img: "/images/service-astrology.jpg",
    alt: "Golden Vedic zodiac wheel glowing against a midnight indigo starry sky",
    Art: ZodiacWheel,
    badge: "bg-astro-soft text-astro",
    href: "/consultations",
  },
  {
    n: "02",
    title: "Psychology & Counselling",
    text: "Understand your mind, emotional patterns, and relationships with gentle, grounded psychological support.",
    img: "/images/service-psychology.jpg",
    alt: "Balanced smooth river stones beside calm water at sunset",
    Art: MindRipples,
    badge: "bg-psych-soft text-psych",
    href: "/consultations",
  },
  {
    n: "03",
    title: "Spirituality & Self-Discovery",
    text: "Connect with your inner self through mindfulness, sound healing, and calming daily practices.",
    img: "/images/service-spirituality.jpg",
    alt: "Luminous pale pink and cream lotus flower glowing against a starry night sky",
    Art: Lotus,
    badge: "bg-spirit-soft text-spirit",
    href: "/consultations",
  },
];

export default function Paths() {
  return (
    <section
      id="paths"
      className="bg-gradient-to-b from-[#f9ebe2] via-cream to-[#f8ece6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Our Services
          </p>
          <h2 className="mt-4 font-display text-5xl font-light leading-[1.05] tracking-tight text-indigo sm:text-6xl">
            Your Path to a <em className="text-gold-deep">Balanced Life</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            Each path illuminates a different layer of your journey. Together,
            Astrology, Psychology, and Spirituality offer a grounded, holistic
            way to understand where you are — and where to go next.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {SERVICES.map(
            ({ n, title, text, img, alt, Art, badge, href }, i) => (
              <Reveal
                key={title}
                delay={i * 120}
                className={i === 1 ? "md:translate-y-10" : ""}
              >
                <article className="group">
                  <Link href={href} className="block">
                    <div className="arch relative aspect-[4/5] bg-sand">
                      <Image
                        src={img}
                        alt={alt}
                        fill
                        sizes="(min-width: 768px) 30vw, 90vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                      <span className="absolute bottom-5 left-6 font-display text-sm tracking-[0.3em] text-paper/90">
                        {n}
                      </span>
                      <span
                        className={`absolute bottom-4 right-4 grid h-16 w-16 place-items-center rounded-full shadow-lg ${badge}`}
                      >
                        <Art className="h-12 w-12" />
                      </span>
                    </div>
                  </Link>
                  <div className="mx-auto max-w-sm pt-6 text-center">
                    <h3 className="font-display text-3xl text-indigo sm:text-[2rem]">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2 sm:text-base">
                      {text}
                    </p>
                    <Link
                      href={href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo transition group-hover:text-gold-deep"
                    >
                      Explore More
                      <ArrowRight
                        className="h-4 w-4 transition group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
