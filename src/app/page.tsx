import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Specialties } from "@/components/sections/Specialties";
import { Team } from "@/components/sections/Team";
import { Structure } from "@/components/sections/Structure";
import { Faq } from "@/components/sections/Faq";
import { Booking } from "@/components/sections/Booking";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Specialties />
        <Team />
        <Structure />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
