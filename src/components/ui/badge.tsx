import * as React from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "secondary" | "success" | "warning" | "danger";

const styles: Record<BadgeVariant, string> = {
  default: "bg-primary/12 text-primary border-primary/30",
  secondary: "bg-muted text-foreground border-border",
  success: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30",
  danger: "bg-red-500/12 text-red-700 dark:text-red-300 border-red-500/30",
};

export function Badge({
  variant = "default",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
