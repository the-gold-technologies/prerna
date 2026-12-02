"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LogoMark } from "./art";
import { useBooking } from "./BookingProvider";
import { LotusSparkles } from "../shared/Ornaments";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/consultations" },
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
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden ${
        scrolled || open
          ? "border-b border-line/70 bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className={`flex items-center gap-2.5 ${light ? "text-peach-gold" : "text-indigo"}`}
          aria-label="PRERNA home"
        >
          <LogoMark className="h-9 w-9" />
          <span
            className={`font-display text-2xl font-normal tracking-[0.14em] transition ${light ? "text-paper" : "text-ink"}`}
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
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition sm:block ${light ? "bg-peach-gold text-indigo hover:bg-peach-glow" : "bg-indigo text-cream shadow-[0_12px_28px_-14px_rgba(34,26,76,0.6)] hover:bg-violet"}`}
          >
            Book a session
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${light ? "text-paper" : "text-ink"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line/70 px-5 pb-6 pt-2 lg:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`block py-3.5 text-lg ${isActive(l.href) ? "font-semibold text-indigo" : "text-ink-2"}`}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo py-3.5 font-semibold text-cream shadow-[0_18px_40px_-18px_rgba(34,26,76,0.6)] transition hover:bg-violet"
          >
            Book a session
          </button>
          <LotusSparkles className="mt-8" />
        </div>
      )}
    </header>
  );
}
