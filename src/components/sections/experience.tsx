import { experienceData } from "@/lib/data";
import GlitchedText from "../ui/glitched-text";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
          <GlitchedText text="My Chronicle" context="title" />
        </h2>
        <div className="relative mt-16">
          <div
            className="absolute left-1/2 top-0 -ml-px h-full w-0.5 bg-primary/20"
            aria-hidden="true"
          ></div>
          <div className="space-y-12">
            {experienceData.map((item, index) => (
              <div
                key={item.id}
                className="relative flex items-start gap-6 lg:gap-8"
              >
                <div
                  className={`flex-shrink-0 lg:flex-grow lg:basis-0 lg:text-right ${
                    index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-block rounded-md bg-accent/10 px-3 py-1 text-sm text-accent">
                    {item.date}
                  </div>
                </div>
                <div className="relative flex h-8 w-8 flex-shrink-0 items-center justify-center lg:order-1">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-primary/50"></span>
                  <span className="relative block h-4 w-4 rounded-full bg-primary glow"></span>
                </div>
                <div
                  className={`flex-shrink-0 rounded-lg p-6 shadow-lg lg:flex-grow lg:basis-0 ${
                    index % 2 === 0
                      ? "lg:order-2 bg-card"
                      : "lg:order-1 bg-secondary"
                  }`}
                >
                  <h3 className="text-xl font-bold font-headline text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-foreground">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
