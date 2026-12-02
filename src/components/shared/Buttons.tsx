"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBooking } from "../home/BookingProvider";

const primary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(34,26,76,0.6)] transition hover:bg-violet";
const secondary =
  "inline-flex items-center justify-center rounded-full border border-indigo/70 bg-cream/40 backdrop-blur-sm px-7 py-4 font-medium text-indigo transition hover:bg-cream/80";

/* Opens the shared booking modal. */
export function BookButton({
  label = "Book a 1-1 session",
  area,
  variant = "primary",
  className = "",
}: {
  label?: string;
  area?: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={() => openBooking(area)}
      className={`${variant === "primary" ? primary : secondary} ${className}`}
    >
      {label}
      {variant === "primary" && (
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      )}
    </button>
  );
}

export function LinkButton({
  href,
  label,
  variant = "secondary",
  className = "",
}: {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${variant === "primary" ? primary : secondary} ${className}`}
    >
      {label}
      {variant === "primary" && (
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      )}
    </Link>
  );
}
