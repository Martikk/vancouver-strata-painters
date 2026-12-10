import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import MobileCtaBar from "@/components/sections/MobileCtaBar";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import QuoteSection from "@/components/sections/QuoteSection";
import ServiceArea from "@/components/sections/ServiceArea";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import { jsonLd, structuredData } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData())} />
      <Header />
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Projects />
        <Faq />
        <ServiceArea />
        <QuoteSection />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
