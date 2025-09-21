"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { TerminalSquare } from "lucide-react";
import { useTerminal } from "@/hooks/use-terminal";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { toggleTerminal } = useTerminal();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline text-lg text-primary text-shadow">
              M T M
            </span>
          </Link>
          <div className="hidden md:flex md:gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="glitch-text" data-text={link.label}>
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTerminal}
            aria-label="Open Terminal (Ctrl + `)"
          >
            <TerminalSquare className="h-5 w-5 neon-icon" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
