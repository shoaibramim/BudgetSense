"use client";

import { ThemeToggle } from "./components/theme-toggle";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="container-custom min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8 max-w-2xl mx-auto py-12">
        {/* Hero Section */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            BudgetSense
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            Your intelligent companion for smart budget management
          </p>
        </div>

        {/* Theme Status Card */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4 smooth-transition">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Current Theme
            </p>
            <p className="text-3xl font-bold capitalize">
              {mounted ? currentTheme : "Loading..."}
            </p>
          </div>

          {/* Theme Toggle Button */}
          <div className="flex justify-center pt-2">
            <ThemeToggle />
          </div>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-secondary/50 rounded-lg p-4 smooth-transition">
            <div className="font-semibold">✓ Tailwind CSS</div>
            <div className="text-muted-foreground">Configured</div>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 smooth-transition">
            <div className="font-semibold">✓ shadcn/ui</div>
            <div className="text-muted-foreground">Ready</div>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 smooth-transition">
            <div className="font-semibold">✓ Theme System</div>
            <div className="text-muted-foreground">Active</div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-sm text-muted-foreground pt-4">
          Segment 1 Setup Complete • Ready for Development
        </p>
      </div>
    </div>
  );
}