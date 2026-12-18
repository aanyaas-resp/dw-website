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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Clients />
        <Services />
        <Benefits />
        <OurWork />
        <Dermatology />
        <WhatWeDo />
        <Awards />
        <Newsletter />
      
      </main>
      <Footer />
    </>
  );
}
