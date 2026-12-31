import Header from "@/components/Header";
import Hero from "@/components/Hero";
import {
  Comparison,
  Faq,
  FinalCta,
  Footer,
  HowItWorks,
  Scoring,
  TicketAnatomy,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TicketAnatomy />
        <HowItWorks />
        <Comparison />
        <Scoring />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
