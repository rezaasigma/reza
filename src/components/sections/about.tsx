import Image from "next/image";
import { HudCard } from "../ui/hud-card";
import GlitchedText from "../ui/glitched-text";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const profileImage = PlaceHolderImages.find(p => p.id === "profile-pic");

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative h-96 w-full lg:h-[32rem]">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt="Muhammad Thoriza Ma'ali"
                fill
                className="rounded-lg object-cover object-top shadow-lg glow-lg"
                data-ai-hint={profileImage.imageHint}
              />
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
              <GlitchedText text="About Me" context="title" />
            </h2>
            <HudCard className="mt-8">
              <p className="text-muted-foreground">
                <GlitchedText text="Hello, I'm Muhammad Thoriza Ma'ali, a passionate developer and creative technologist with a love for building immersive digital experiences. My journey in the world of programming started with a fascination for video games, which quickly evolved into a broader interest in software development, 3D modeling, and interactive design." context="body" />
              </p>
              <p className="mt-4 text-muted-foreground">
                <GlitchedText text="I thrive on challenges and am constantly exploring new technologies to push the boundaries of what's possible. This portfolio is a reflection of my dedication, blending my technical skills with a cyberpunk aesthetic that inspires me." context="body" />
              </p>
            </HudCard>
          </div>
        </div>
      </div>
    </section>
  );
}
