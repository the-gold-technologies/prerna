import type { Metadata } from "next";
import BookingProvider from "@/components/home/BookingProvider";
import Nav from "@/components/home/Nav";
import Closing from "@/components/home/Closing";
import {
  ReportHero,
  ReportPipeline,
  ReportDelivery,
  JourneyPath,
  ReportFaq,
} from "@/components/report";

export const metadata: Metadata = {
  title: "PRERNA · Personalised Vedic Report & Consultation",
  description:
    "An automated, personalised Astrotherapy report on your birth chart and numbers, across career, love, health and your natural strengths, with an optional 1-1 session.",
};

export default function ReportPage() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        <ReportHero />
        {/* What's inside → how it's made → doubts answered → how it arrives.
            FAQ sits mid-page so it doesn't butt against the closing CTA
            (both use bg-card and each carries its own button). */}
        <JourneyPath />
        <ReportPipeline />
        <ReportFaq />
        <ReportDelivery />
      </main>
      <Closing />
    </BookingProvider>
  );
}
