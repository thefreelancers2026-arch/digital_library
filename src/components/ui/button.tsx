import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]",
          {
            "bg-primary text-white hover:bg-primary/90 shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]":
              variant === "primary",
            "bg-surface-muted text-foreground hover:bg-surface-muted/80 border border-border":
              variant === "secondary",
            "border border-border bg-transparent hover:bg-surface-muted/50 text-foreground":
              variant === "outline",
            "text-text-muted hover:text-foreground hover:bg-surface-muted/50":
              variant === "ghost",
            "h-8 px-3 text-sm rounded-md": size === "sm",
            "h-10 px-4 py-2": size === "md",
            "h-12 px-8 text-lg": size === "lg",
          },
          className
        )}
        style={{ transitionTimingFunction: "var(--ease-out)" }}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
