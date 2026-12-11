import BookingProvider from "@/components/home/BookingProvider";
import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Snapshot from "@/components/home/Snapshot";
import HowItWorks from "@/components/home/HowItWorks";
import Journey from "@/components/home/Journey";
import Report from "@/components/home/Report";
import Faq from "@/components/home/Faq";
import Closing from "@/components/home/Closing";

/*
 * One main path: free snapshot → ₹499 personalised report → optional 1-1.
 */
export default function HomePage() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        {/* 1. Who we are */}
        <Hero />
        <About />
        {/* 2. Quick start: free snapshot */}
        <Snapshot />
        {/* 3. The path, and the framework behind it */}
        <HowItWorks />
        <Journey />
        {/* 4. Next step: the personalised report */}
        <Report />
        {/* 5. Remove doubts, then invite */}
        <Faq />
        <Closing />
      </main>
    </BookingProvider>
  );
}
