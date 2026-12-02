import BookingProvider from "@/components/home/BookingProvider";
import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Paths from "@/components/home/Paths";
import HowItWorks from "@/components/home/HowItWorks";
import FreeInsight from "@/components/home/FreeInsight";
import LifeAreas from "@/components/home/LifeAreas";
import Journey from "@/components/home/Journey";
import Report from "@/components/home/Report";
import Faq from "@/components/home/Faq";
import Closing from "@/components/home/Closing";

export default function HomePage() {
  return (
    <BookingProvider>
      <Nav />
      <main>
        {/* 1. Who we are */}
        <Hero />
        <About />
        {/* 2. Meet the visitor where they are, then show the three paths */}
        <LifeAreas />
        <Paths />
        {/* 3. How it works and where it leads */}
        <HowItWorks />
        <Journey />
        {/* 4. The two ways to begin: premium report, then a free first step */}
        <Report />
        <div className="h-24 lg:h-32" />
        <FreeInsight />
        {/* 5. Remove doubts, then invite */}
        <Faq />
        <Closing />
      </main>
    </BookingProvider>
  );
}
