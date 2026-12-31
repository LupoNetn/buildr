import Header from "@/components/Header";
import {
  Comparison,
  Faq,
  FinalCta,
  Footer,
  Hero,
  HowItWorks,
  Scoring,
  TicketPreview,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TicketPreview />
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
