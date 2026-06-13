import MouseSpotlight from "@/components/MouseSpotlight";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import ScrollRevealManager from "@/components/ScrollRevealManager";

export default function Home() {
  return (
    <>
      <ScrollRevealManager />
      <MouseSpotlight />
      <Navbar />
      <Hero />
      <HowItWorks />
      <CTA />
    </>
  );
}
