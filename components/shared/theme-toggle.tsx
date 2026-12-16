"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const active = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const timeout = window.setTimeout(() => setTheme(active), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    localStorage.setItem("nextstarter-theme", next);
    document.cookie = `nextstarter-theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    setTheme(next);
  }

  return (
    <Button
      className="border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--muted)] hover:bg-[var(--surface)]"
      size="icon"
      variant="outline"
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
    >
      {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}
