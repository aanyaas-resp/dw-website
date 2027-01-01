import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Clients from "@/components/home/Clients";
import Services from "@/components/home/Services";
import Benefits from "@/components/home/Benefits";
import OurWork from "@/components/home/OurWork";
import Dermatology from "@/components/home/Dermatology";
import WhatWeDo from "@/components/home/WhatWeDo";
import Footer from "@/components/layout/Footer";
import EditorialSections from "@/components/home/EditorialSections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <About />
        <Clients />
        <OurWork />
        <Dermatology />
        <Benefits />
        <Services />
        <EditorialSections />
        <WhatWeDo />
      </main>
      <Footer />
    </>
  );
}
