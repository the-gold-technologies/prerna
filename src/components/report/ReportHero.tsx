"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "../home/BookingProvider";
import PageHero, { heroPrimaryBtn, heroSecondaryBtn } from "../shared/PageHero";

export { CHAPTERS, ROMAN } from "./chapters";

export function ReportHero() {
  const { openBooking } = useBooking();

  return (
    <PageHero
      eyebrow="Personalised report & journey"
      lines={["Your Life.", "In the Stars.", "Read with Care."]}
      intro="A premium analysis of your chart and every major area of your life, explained to you on a private 1-1 call."
      image="/images/night-sky.jpg"
      imageAlt="A violet night sky full of stars with a shooting star above a mountain ridge at dusk"
      imageClassName="object-[70%_50%]"
      scrollTo="#journey"
      scrollLabel="Scroll down to see the journey"
      actions={
        <>
          <button
            type="button"
            onClick={() => openBooking()}
            className={heroPrimaryBtn}
          >
            Get my report
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
          <a href="#journey" className={heroSecondaryBtn}>
            See the journey
          </a>
        </>
      }
    />
  );
}
