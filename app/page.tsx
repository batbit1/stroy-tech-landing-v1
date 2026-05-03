import BackgroundEffects from "@/components/BackgroundEffects";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import Guarantees from "@/components/Guarantees";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Documents from "@/components/Documents";
import Contacts from "@/components/Contacts";

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Trust />
        <Services />
        <Guarantees />
        <Projects />
        <Process />
        <CTA />
        <Documents />
        <Contacts />
      </main>
    </>
  );
}
