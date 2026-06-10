"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-1 rounded-full glass border border-border/50 p-1">
      <button
        onClick={() => setLocale("fr")}
        className={cn(
          "px-3 py-1 rounded-full text-xs font-mono font-medium transition-all duration-300",
          locale === "fr"
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        FR
      </button>
      <button
        onClick={() => setLocale("en")}
        className={cn(
          "px-3 py-1 rounded-full text-xs font-mono font-medium transition-all duration-300",
          locale === "en"
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
    </div>
  );
}