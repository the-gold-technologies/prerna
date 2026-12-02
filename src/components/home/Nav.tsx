"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { LogoMark } from "./art";
import { useBooking } from "./BookingProvider";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Personalised Report", href: "/report" },
  // { label: "Free Tools", href: "/free-tools" },
  // { label: "Today's Sky", href: "/today" },
  // { label: "Blog", href: "/blog" },
  { label: "Contact us", href: "/contact" },
];

export default function Nav({ overDark = false }: { overDark?: boolean }) {
  const { openBooking } = useBooking();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const light = overDark && !scrolled && !open;
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden ${
          scrolled
            ? "border-b border-line/70 bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-gold"
            aria-label="PRERNA home"
          >
            <LogoMark className="h-9 w-9" />
            <span
              className={`font-display text-2xl font-semibold tracking-[0.18em] transition ${light ? "text-paper" : "text-ink"}`}
            >
              PRERNA
            </span>
          </Link>

          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-8"
            aria-label="Primary"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`text-sm transition ${light ? "hover:text-paper" : "hover:text-ink"} ${isActive(l.href) ? (light ? "font-semibold text-paper" : "font-semibold text-ink") : light ? "text-paper/75" : "text-ink-2"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openBooking()}
              className={`hidden cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-inset ring-gold/45 transition sm:block ${light ? "bg-paper text-ink hover:bg-dawn" : "bg-ink text-paper hover:bg-astro"}`}
            >
              Book a session
            </button>
            <button
              onClick={() => setOpen(true)}
              className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full lg:hidden ${light ? "text-paper" : "text-ink"}`}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu (solid bubble reveal from top-right menu button) */}
      <div
        role="dialog"
        aria-modal={open}
        aria-hidden={!open}
        aria-label="Mobile navigation"
        style={{
          clipPath: open
            ? "circle(125vmax at calc(100% - 42px) 36px)"
            : "circle(0px at calc(100% - 42px) 36px)",
        }}
        className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#fef0e3] text-indigo will-change-[clip-path] transition-[clip-path,visibility] duration-700 ease-in-out lg:hidden print:hidden ${
          open ? "visible" : "pointer-events-none invisible"
        }`}
      >
        {/* Top bar */}
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-indigo/10 px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 text-indigo"
            aria-label="PRERNA home"
          >
            <LogoMark className="h-9 w-9 text-indigo" />
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-indigo">
              PRERNA
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-indigo transition hover:bg-indigo/5"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" strokeWidth={1.6} />
          </button>
        </div>

        {/* Links + CTA */}
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col px-8 pb-6 pt-8 sm:px-12"
        >
          <ul className="space-y-5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`block text-[1.25rem] transition hover:text-gold-deep ${
                    isActive(l.href)
                      ? "font-semibold text-gold-deep"
                      : "font-normal text-indigo"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
            className="mt-9 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-indigo px-7 py-4 text-base font-semibold text-cream shadow-[0_18px_40px_-18px_rgba(34,26,76,0.75)] transition hover:bg-violet"
          >
            Book a Session
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </nav>

        {/* Bottom lotus & sparkles motif */}
        <div
          aria-hidden="true"
          className="relative mt-auto flex shrink-0 flex-col items-center justify-end overflow-hidden pb-6 pt-10"
        >
          <svg
            viewBox="0 0 400 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full"
            fill="none"
          >
            <path
              d="M0 55 C90 25, 160 65, 240 42 C310 22, 360 45, 400 32 L400 90 L0 90 Z"
              fill="#e9d8cf"
              fillOpacity="0.45"
            />
            <path
              d="M0 68 C110 42, 200 78, 300 54 C350 42, 380 58, 400 52 L400 90 L0 90 Z"
              fill="#dfd0cc"
              fillOpacity="0.4"
            />
          </svg>

          {/* Three 4-point gold sparkles */}
          <div className="relative mb-2 flex w-48 items-end justify-between text-gold">
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 translate-y-2"
              fill="currentColor"
            >
              <path d="M10 0 C10.8 6.5 13.5 9.2 20 10 C13.5 10.8 10.8 13.5 10 20 C9.2 13.5 6.5 10.8 0 10 C6.5 9.2 9.2 6.5 10 0 Z" />
            </svg>
            <svg
              viewBox="0 0 20 20"
              className="h-3 w-3 -translate-y-2"
              fill="currentColor"
            >
              <path d="M10 0 C10.8 6.5 13.5 9.2 20 10 C13.5 10.8 10.8 13.5 10 20 C9.2 13.5 6.5 10.8 0 10 C6.5 9.2 9.2 6.5 10 0 Z" />
            </svg>
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 translate-y-2"
              fill="currentColor"
            >
              <path d="M10 0 C10.8 6.5 13.5 9.2 20 10 C13.5 10.8 10.8 13.5 10 20 C9.2 13.5 6.5 10.8 0 10 C6.5 9.2 9.2 6.5 10 0 Z" />
            </svg>
          </div>

          <LogoMark className="relative h-16 w-20 text-indigo/85" />
        </div>
      </div>
    </>
  );
}
