"use client";

import React, { useState } from "react";
import Link from "../shared/SmartLink";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { LogoMark } from "./art";
import Reveal from "./Reveal";
import { BotanicalBranch } from "../shared/Ornaments";
import Wordmark from "../shared/Wordmark";
import { useBooking } from "./BookingProvider";

const FOOTER = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Services", href: "/service" },
      { label: "Personalised Report", href: "/report" },
      { label: "Free snapshot", href: "/#free-insight" },
    ],
  },
  // Hidden until these pages get the new design:
  // {
  //   title: "Resources",
  //   links: [
  //     { label: "Free Tools", href: "/free-tools" },
  //     { label: "Your birth chart (Kundli)", href: "/chart" },
  //     { label: "Today's sky & panchang", href: "/today" },
  //     { label: "Element Quiz", href: "/quiz" },
  //     { label: "Blog & articles", href: "/blog" },
  //   ],
  // },
  {
    title: "Connect",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Book a session", href: "/service" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Disclaimer", href: "/disclaimer" },
];

function SocialIcons() {
  const iconCls =
    "grid h-10 w-10 place-items-center rounded-full text-cream/85 transition hover:bg-cream/10 hover:text-peach-gold";
  return (
    <div className="mt-7 flex items-center gap-4">
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="PRERNA on Instagram"
        className={iconCls}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.8"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="PRERNA on YouTube"
        className={iconCls}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.25v-6.5L15.6 12 10 15.25Z" />
        </svg>
      </a>
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="PRERNA on WhatsApp"
        className={iconCls}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          <path
            d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.6-.4c.2-.1.4-.1.6 0l1.5.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.8-.5.3-1.2.4-1.9.2-1.8-.5-3.6-2-4.5-3.8-.5-.9-.6-1.9-.4-2.5Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="PRERNA on LinkedIn"
        className={iconCls}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>
    </div>
  );
}

export default function Closing({ showCta = true }: { showCta?: boolean }) {
  const { openBooking } = useBooking();
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      {/* Final CTA — "Your journey inward begins with one small step." */}
      {showCta && (
        <section className="relative isolate overflow-hidden bg-card py-28 lg:py-36">
          {/* "Prerna" in Devanagari, faint behind the copy */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[11rem] font-semibold leading-none text-gold/[0.11] sm:text-[20rem] lg:text-[26rem]"
          >
            प्रेरणा
          </span>
          {/* Small leaf branches in the bottom-left and bottom-right corners */}
          <BotanicalBranch className="absolute -bottom-3 -left-2 -z-10 w-16 opacity-70 sm:w-20 lg:w-24" />
          <BotanicalBranch
            flip
            className="absolute -bottom-3 -right-2 -z-10 w-16 opacity-70 sm:w-20 lg:w-24"
          />
          <Reveal className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
            <h2 className="font-display text-5xl font-normal leading-[1.08] sm:text-6xl lg:text-7xl">
              Your journey inward begins
              <br className="hidden sm:block" /> with one small step.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              Explore yourself. Understand your patterns. Discover your purpose.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/report"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(34,26,76,0.6)] transition hover:bg-violet sm:w-auto"
              >
                Begin Your Journey
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openBooking()}
                className="w-full cursor-pointer rounded-full border border-indigo/70 bg-cream/40 px-7 py-4 font-medium text-indigo backdrop-blur-sm transition hover:bg-cream/80 sm:w-auto"
              >
                Book a Consultation
              </button>
            </div>
          </Reveal>
        </section>
      )}

      <footer className="relative isolate overflow-hidden border-t border-gold/25 bg-indigo text-cream print:hidden">
        {/* Full-width gold PRERNA watermark, aligned to the content column;
            letters rise in as the footer scrolls into view */}
        <div className="absolute inset-x-0 bottom-0 -z-10">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Wordmark text="PRERNA" className="text-cream/[0.06]" />
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-14 sm:px-8 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1.65fr_1.15fr] lg:gap-12">
            {/* Brand + Mission + Socials */}
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3 text-cream"
              >
                <LogoMark className="h-10 w-10 text-cream" />
                <span className="font-display text-2xl font-normal tracking-[0.2em] text-cream sm:text-[1.7rem]">
                  PRERNA
                </span>
              </Link>
              <p className="mt-2.5 text-xs font-medium tracking-[0.06em] text-cream/85">
                Purpose • Presence • Peace
              </p>
              <p className="mt-5 max-w-xs text-base leading-relaxed text-cream/80">
                A holistic space for self-discovery and conscious living.
              </p>
              <SocialIcons />
            </div>

            {/* Mobile Accordions (< md) */}
            <div className="divide-y divide-cream/15 border-y border-cream/15 md:hidden">
              {FOOTER.map((col) => {
                const isOpen = openSection === col.title;
                return (
                  <div key={col.title}>
                    <button
                      type="button"
                      onClick={() => setOpenSection(isOpen ? null : col.title)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-base font-medium text-cream transition hover:text-peach-gold"
                    >
                      <span>{col.title}</span>
                      <ChevronRight
                        className={`h-5 w-5 text-cream/80 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                        strokeWidth={1.6}
                      />
                    </button>
                    {isOpen && (
                      <ul className="space-y-2.5 pb-4">
                        {col.links.map((l) => (
                          <li key={l.label}>
                            <Link
                              href={l.href}
                              className="block text-sm text-cream/75 transition hover:text-cream"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Columns (md+) */}
            <div className="hidden grid-cols-2 gap-8 md:grid">
              {FOOTER.map((col) => (
                <div key={col.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-peach-gold">
                    {col.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          href={l.href}
                          className="text-sm text-cream/75 transition hover:text-cream"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-base font-medium text-cream">
                Subscribe to our newsletter
              </p>
              {subscribed ? (
                <div className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-cream/10 px-4 py-3 text-sm text-cream ring-1 ring-cream/20">
                  <Check className="h-4 w-4 text-peach-gold" />
                  Thank you for subscribing.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setSubscribed(true);
                  }}
                  className="mt-4 flex items-center rounded-full bg-cream p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-peach-gold"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-indigo outline-none placeholder:text-ink-3"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="grid h-10 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-indigo text-cream transition hover:bg-violet"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Legal & Copyright */}
          <div className="mt-20 border-t border-cream/15 py-8 text-center md:mt-32">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-cream/80 sm:text-sm">
              {LEGAL_LINKS.map((l, i) => (
                <React.Fragment key={l.href}>
                  {i > 0 && <span className="text-cream/35">|</span>}
                  <Link href={l.href} className="transition hover:text-cream">
                    {l.label}
                  </Link>
                </React.Fragment>
              ))}
            </div>
            <p className="mt-4 text-xs text-cream/65 sm:text-sm">
              © 2026 PRERNA. All rights reserved.
            </p>
            <p className="mt-4 text-center text-[11px] text-cream/60 md:-mt-4 md:text-right">
              Designed &amp; developed by{" "}
              <a
                href="https://thegoldtechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition hover:text-cream"
              >
                TGT
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
