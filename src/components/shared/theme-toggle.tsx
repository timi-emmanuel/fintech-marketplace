"use client";

import { useTheme } from "@/components/shared/theme-provider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();
  return (
    <Button variant="outline" size="sm" onClick={toggleTheme}>
      Theme
    </Button>
  );
}
