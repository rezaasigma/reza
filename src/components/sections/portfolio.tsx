"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { HudCard } from "../ui/hud-card";
import GlitchedText from "../ui/glitched-text";
import { portfolioData, portfolioCategories } from "@/lib/data";
import type { Project } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getImageUrl = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageUrl || "";
  }
  
  const getImageHint = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageHint || "";
  }

  return (
    <section id="portfolio" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
          <GlitchedText text="My Portfolio" context="title" />
        </h2>

        <Tabs defaultValue="All" className="mt-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {portfolioCategories.map((category) => (
              <TabsTrigger key={category} value={category}>
                <span className="glitch-text" data-text={category}>
                  {category}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {portfolioCategories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-2 lg:grid-cols-3">
                {portfolioData
                  .filter(
                    (p) => category === "All" || p.category === category
                  )
                  .map((project) => (
                    <div
                      key={project.id}
                      className="group cursor-pointer"
                      onClick={() => setSelectedProject(project)}
                    >
                      <HudCard
                        className="overflow-hidden transition-all duration-300 h-full flex flex-col group-hover:border-accent group-hover:shadow-2xl group-hover:shadow-accent/20"
                      >
                        <div className="group">
                          <AspectRatio ratio={16 / 9}>
                            <Image
                              src={getImageUrl(project.image)}
                              alt={project.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              data-ai-hint={getImageHint(project.image)}
                            />
                          </AspectRatio>
                          <div className="p-6 flex-grow">
                            <h3 className="font-headline text-xl font-bold text-accent">
                              {project.title}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                              {project.description.substring(0, 100)}...
                            </p>
                          </div>
                        </div>
                      </HudCard>
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-background border-primary">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="font-headline text-3xl text-primary text-shadow">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedProject.category}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-8 py-4 md:grid-cols-2">
                <div>
                <Carousel className="w-full">
                  <CarouselContent>
                    {selectedProject.images.map((imgId, index) => (
                      <CarouselItem key={index}>
                         <AspectRatio ratio={16 / 9}>
                          <Image
                            src={getImageUrl(imgId)}
                            alt={`${selectedProject.title} screenshot ${index + 1}`}
                            fill
                            className="rounded-md object-cover"
                            data-ai-hint={getImageHint(imgId)}
                          />
                        </AspectRatio>
                      </CarouselItem>
                    ))}
                    {selectedProject.video && (
                       <CarouselItem>
                        <AspectRatio ratio={16/9}>
                            <iframe 
                                className="w-full h-full"
                                src={selectedProject.video} 
                                title="YouTube video player" 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen>
                            </iframe>
                        </AspectRatio>
                       </CarouselItem>
                    )}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
                </div>
                <div>
                  <h4 className="font-headline text-xl text-accent">About this project</h4>
                  <p className="mt-2 text-muted-foreground">
                    {selectedProject.description}
                  </p>
                  <h4 className="mt-6 font-headline text-xl text-accent">Technologies Used</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
