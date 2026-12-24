import React from "react";
import {
  Navbar,
  Hero,
  About,
  Skills,
  Process,
  Work,
  Contact,
  Footer,
} from "@/components/sections";
import { UnderwaterScene } from "@/components/UnderwaterScene";

export default function Home() {
  return (
    <>
      <UnderwaterScene />
      <div className="scroll-proxy portfolio-shell">
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Process />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
