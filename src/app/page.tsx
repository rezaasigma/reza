import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { Skills } from "@/components/sections/skills";
import InteractiveTerminal from "@/components/ui/interactive-terminal";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <div className="container px-4 md:px-6">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Portfolio />
        <Contact />
      </div>
      <InteractiveTerminal />
    </div>
  );
}
