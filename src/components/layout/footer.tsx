import { socialLinks } from "@/lib/data";
import { Github, Linkedin, Mail, Code } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function Footer() {
  return (
    <footer className="w-full border-t border-primary/10 py-6">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <div className="text-center text-sm text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Muhammad Thoriza Ma'ali. All rights reserved.
          <br />
          <span className="text-xs">
            A showcase of skills in a cyberpunk dimension.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="sm">
            <a href="https://github.com/rezaasigma/reza" target="_blank" rel="noopener noreferrer">
                <Code className="mr-2" />
                Source Code
            </a>
          </Button>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.name.toLowerCase() as keyof typeof iconMap] || Github;
              return (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground transition-colors hover:text-accent"
                >
                  <Icon className="h-6 w-6" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
