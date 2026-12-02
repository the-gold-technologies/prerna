"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "../home/BookingProvider";
import PageHero, { heroPrimaryBtn, heroSecondaryBtn } from "../shared/PageHero";

export function ConsultHero() {
  const { openBooking } = useBooking();

  return (
    <PageHero
      eyebrow="Consultations & services"
      lines={["Ask.", "Reflect.", "Move Forward."]}
      intro="Career, marriage, money, a child who is struggling, a decision that will not settle. Speak one to one with a Vedic astrologer, a counsellor or a spiritual practitioner, and leave with a clearer next step."
      image="/images/counselling.jpg"
      imageAlt="A counsellor listening warmly to a client across a small table by a window"
      /* Flipped so the counsellor sits on the right, away from the text */
      imageClassName="-scale-x-100 object-[30%_40%]"
      scrollTo="#areas"
      scrollLabel="Scroll down to find your life area"
      actions={
        <>
          <button
            type="button"
            onClick={() => openBooking()}
            className={heroPrimaryBtn}
          >
            Book a session
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
          <a href="#areas" className={heroSecondaryBtn}>
            Find your life area
          </a>
        </>
      }
    />
  );
}
