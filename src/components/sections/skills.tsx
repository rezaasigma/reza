"use client";

import { useEffect, useState, useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { skillsData, skillCategories } from "@/lib/data";
import { Code, Database, Braces, Cuboid, PenTool, Gamepad2, Film } from "lucide-react";
import GlitchedText from "@/components/ui/glitched-text";
import { HudCard } from "../ui/hud-card";

const categoryIcons = {
  "Languages": <Code className="h-5 w-5 text-accent" />,
  "Frameworks & Libraries": <Braces className="h-5 w-5 text-accent" />,
  "Databases & Tools": <Database className="h-5 w-5 text-accent" />,
  "3D & Design": <PenTool className="h-5 w-5 text-accent" />,
  "Game Design": <Gamepad2 className="h-5 w-5 text-accent" />,
  "Video Editing": <Film className="h-5 w-5 text-accent" />,
};

function ThreeDCube() {
  return (
    <div className="group [perspective:1000px]">
      <div className="relative h-12 w-12 transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute flex h-full w-full items-center justify-center border border-primary/50 bg-primary/10 [backface-visibility:hidden]">
          <Cuboid className="h-6 w-6 text-primary" />
        </div>
        <div className="absolute flex h-full w-full items-center justify-center border border-accent/50 bg-accent/10 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <Cuboid className="h-6 w-6 text-accent" />
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if(ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);
  
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
            <GlitchedText text="My Arsenal" />
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A collection of technologies I wield to build digital experiences.
          </p>
        </div>

        <div ref={ref} className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <HudCard key={category.title} className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-xl font-bold text-accent">
                  {category.title}
                </h3>
                {categoryIcons[category.title as keyof typeof categoryIcons]}
              </div>
              <div className="mt-6 space-y-4">
                {skillsData
                  .filter((skill) => skill.category === category.id)
                  .map((skill) => (
                    <div key={skill.name}>
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <Progress
                        value={isIntersecting ? skill.level : 0}
                        className="mt-1 h-2 transition-all duration-1000 ease-out"
                      />
                    </div>
                  ))}
              </div>
            </HudCard>
          ))}
        </div>
        <div className="mt-16 flex justify-center gap-8">
            <ThreeDCube />
            <ThreeDCube />
            <ThreeDCube />
        </div>
      </div>
    </section>
  );
}
