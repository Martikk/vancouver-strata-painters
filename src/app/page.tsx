import Estimator from "@/components/sections/Estimator";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import {RoomProvider} from "@/components/ui/RoomState";
import Hero from "@/components/sections/Hero";
import MobileCtaBar from "@/components/sections/MobileCtaBar";
import Process from "@/components/sections/Process";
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
        <RoomProvider>
          <Hero />
          <Process />
          <Estimator />
        </RoomProvider>
        <Services />
        <WhyUs />
        <Faq />
        <ServiceArea />
        <QuoteSection />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
