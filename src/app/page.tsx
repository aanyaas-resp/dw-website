import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Benefits from "@/components/sections/Benefits";
import OurWork from "@/components/sections/OurWork";
import Dermatology from "@/components/sections/Dermatology";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Awards from "@/components/sections/Awards";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/sections/Footer";
import Showreel from "@/components/sections/Showreel";
import EditorialSections from "@/components/sections/EditorialSections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* <Showreel /> */}
        <About />
        <Clients />
        <OurWork />
        <Benefits />
        <Services />
        <EditorialSections />
        <Awards />
        <Dermatology />
        <WhatWeDo />
        <Newsletter />
      
      </main>
      <Footer />
    </>
  );
}
