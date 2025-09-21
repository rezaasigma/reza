"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import GlitchedText from "../ui/glitched-text";
import { useTypingEffect } from "@/hooks/use-typing-effect";
import { Download } from "lucide-react";

const roles = ["3D MODELING", "GAME DEVELOPER", "PROGRAMMER", "EDITING"];

export function Hero() {
  const nameText = useTypingEffect("Muhammad Thoriza Ma'ali", 100);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  
  const displayedRole = useTypingEffect(roles[currentRoleIndex], 100);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000); // Change role every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-3.5rem)] items-center"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tighter text-primary text-shadow sm:text-7xl md:text-8xl lg:text-9xl font-headline">
            <GlitchedText text={nameText} />
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl h-8">
            <GlitchedText
              text={displayedRole}
            />
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="glow">
              <Link href="#portfolio">View My Work</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="glow-accent">
                <a href="/cv-muhammad-thoriza-maali.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="glow-accent">
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
