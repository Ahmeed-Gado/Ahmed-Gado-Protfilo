import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Intro } from "@/components/sections/Intro";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/work/Work";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Work />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
