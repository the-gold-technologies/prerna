import type { Metadata } from "next";
import BookingProvider from "@/components/home/BookingProvider";
import Nav from "@/components/home/Nav";
import Contact from "@/components/home/Contact";
import Faq from "@/components/home/Faq";
import Closing from "@/components/home/Closing";
import { ContactIntro, ContactWays } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact — PRERNA",
  description:
    "Get in touch with PRERNA. Ask a question, book a 1-1 astrology or counselling session, or find the right guidance for you.",
};

export default function ContactPage() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        <ContactIntro />
        <div className="px-5 sm:px-8">
          <ContactWays />
        </div>
        {/* Form first: it's the main reason people open this page */}
        <div className="pt-12 sm:pt-16">
          <Contact />
        </div>
        {/* Other ways to reach us */}

        <Faq showWriteToUs={false} />
        <Closing showCta={false} />
      </main>
    </BookingProvider>
  );
}
