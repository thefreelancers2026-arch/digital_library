import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors",
        {
          "bg-primary/15 text-primary border border-primary/20":
            variant === "default",
          "bg-surface-muted text-text-muted border border-border":
            variant === "secondary",
          "border border-border text-text-muted": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
