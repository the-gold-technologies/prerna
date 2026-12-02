"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { useBooking } from "../home/BookingProvider";
import PageHero, { heroPrimaryBtn, heroSecondaryBtn } from "../shared/PageHero";

export function AboutHero() {
  const { openBooking } = useBooking();

  return (
    <PageHero
      eyebrow="About PRERNA"
      lines={["Purpose.", "Peace.", "Inspiration."]}
      intro={
        <>
          <span className="font-semibold text-indigo">Prerna</span> (प्रेरणा) is
          the Sanskrit word for <em>inspiration</em>: the quiet push towards
          your own direction. We unite Astrology, Psychology and Spirituality
          into one clear, connected view of you.
        </>
      }
      image="/images/lake-calm.jpg"
      imageAlt="A person sitting quietly at the end of a wooden pier on a still mountain lake"
      imageClassName="object-[60%_50%]"
      scrollTo="#story"
      scrollLabel="Scroll down to read our story"
      actions={
        <>
          <a href="#story" className={heroPrimaryBtn}>
            Get to know us
            <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => openBooking()}
            className={heroSecondaryBtn}
          >
            Book a session
          </button>
        </>
      }
    />
  );
}

export default AboutHero;
