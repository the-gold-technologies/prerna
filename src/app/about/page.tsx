import type { Metadata } from "next";
import BookingProvider from "@/components/home/BookingProvider";
import Nav from "@/components/home/Nav";
import Closing from "@/components/home/Closing";
import {
  AboutHero,
  AboutStory,
  AboutQuote,
  AboutLenses,
  AboutFounder,
  AboutNumbers,
  AboutPromises,
  AboutForYou,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About — PRERNA",
  description:
    "PRERNA means inspiration. A self-discovery and personal guidance platform uniting Astrology, Psychology and Spirituality.",
};

export default function AboutPage() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        <AboutHero />
        {/* What PRERNA is */}
        <AboutStory />
        <AboutLenses />
        <AboutQuote />
        {/* Who's behind it, and why to trust it */}
        <AboutFounder />
        <AboutNumbers />
        <AboutPromises />
        {/* Who it's for: the last word before the closing invite */}
        <AboutForYou />
        <Closing showCta={false} />
      </main>
    </BookingProvider>
  );
}
