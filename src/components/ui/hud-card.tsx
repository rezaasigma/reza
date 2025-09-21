import { cn } from "@/lib/utils";
import React from "react";

const HudCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative p-6 rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm transition-all duration-300",
      "before:content-[''] before:absolute before:-top-px before:-left-px before:w-8 before:h-8 before:border-t-2 before:border-l-2 before:border-accent before:rounded-tl-lg before:transition-all before:duration-300",
      "after:content-[''] after:absolute after:-bottom-px after:-right-px after:w-8 after:h-8 after:border-b-2 after:border-r-2 after:border-accent after:rounded-br-lg after:transition-all after:duration-300",
      "hover:before:w-full hover:before:h-full hover:after:w-full hover:after:h-full",
      className
    )}
    {...props}
  >
    <div className="relative z-10">{children}</div>
  </div>
));

HudCard.displayName = "HudCard";

export { HudCard };
