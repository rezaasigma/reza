"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { HudCard } from "../ui/hud-card";
import GlitchedText from "../ui/glitched-text";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Github, Linkedin, Mail, User, Code } from "lucide-react";

const mapImage = PlaceHolderImages.find(p => p.id === "map");

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBusinessCard, setShowBusinessCard] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: FormData) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", values);
    setIsSubmitting(false);
    form.reset();
    setShowBusinessCard(true);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">
          <GlitchedText text="Connect & Collaborate" context="title" />
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
          <HudCard className="p-6 md:p-8">
            <h3 className="font-headline text-2xl text-accent text-shadow-accent">
              Send a Transmission
            </h3>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-6 space-y-6"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Alias</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. 'ShadowRunner'"
                          {...field}
                          className="bg-background/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Secure Channel (Email)</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="user@domain.net"
                          {...field}
                          className="bg-background/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message Payload</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Your message here..."
                          rows={5}
                          {...field}
                          className="bg-background/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full glow-accent"
                >
                  {isSubmitting ? "Encrypting..." : "Transmit"}
                </Button>
              </form>
            </Form>
          </HudCard>
          <div className="relative h-96 w-full lg:h-auto">
            {mapImage && (
                <Image
                    src={mapImage.imageUrl}
                    alt="World Map"
                    fill
                    className="rounded-lg object-cover opacity-30 saturate-200 hue-rotate-[220deg]"
                    data-ai-hint={mapImage.imageHint}
                />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <h3 className="font-headline text-2xl text-accent text-shadow-accent">
                My Digital Footprint
              </h3>
              <p className="mt-4 text-lg text-muted-foreground">
                Operating from the digital metropolis of Indonesia.
              </p>
              <p className="mt-2 text-muted-foreground">
                Available for remote collaboration across all timezones.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={showBusinessCard} onOpenChange={setShowBusinessCard}>
        <DialogContent className="sm:max-w-[425px] bg-background border-primary">
          <DialogHeader>
            <DialogTitle className="text-primary font-headline text-2xl">
              Transmission Received
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 text-center">
            <p>Thank you! Here is my digital business card.</p>
            <HudCard className="p-6 text-left space-y-3">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-accent" />
                <p>Muhammad Thoriza Ma'ali</p>
              </div>
              <div className="flex items-center gap-3">
                <Code className="h-5 w-5 text-accent" />
                <p>Creative Technologist</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
                <p>thoriza.maali@email.com</p>
              </div>
              <div className="flex items-center gap-3">
                <Linkedin className="h-5 w-5 text-accent" />
                <p>/in/thoriza-maali</p>
              </div>
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 text-accent" />
                <p>/thoriza-maali</p>
              </div>
            </HudCard>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
