"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "../home/BookingProvider";
import ContactWays from "./ContactWays";
import PageHero, { heroPrimaryBtn, heroSecondaryBtn } from "../shared/PageHero";

export { ContactWays };

export function ContactIntro() {
  const { openBooking } = useBooking();

  return (
    <PageHero
      eyebrow="Contact & support"
      lines={["Reach Out.", "Be Heard.", "Find Clarity."]}
      intro="Book a 1-1 consultation, ask a question about your report, or reach out to find the right guidance for your path. Every message is answered personally."
      image="/images/connection.jpg"
      imageAlt="Two hands reaching towards each other between tall stone pillars"
      imageClassName="object-[60%_50%]"
      scrollTo="#contact"
      scrollLabel="Scroll down to the contact form"
      actions={
        <>
          <a href="#contact" className={heroPrimaryBtn}>
            Send a message
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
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

export default ContactIntro;
