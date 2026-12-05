"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "about",    href: "#about"    },
  { label: "journey",  href: "#journey"  },
  { label: "skills",   href: "#skills"   },
  { label: "projects", href: "#projects" },
  { label: "contact",  href: "#contact"  },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { t } = useI18n();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection("#" + entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-1.5 sm:px-3 md:px-6 pt-2 sm:pt-3"
    >
      <nav
        className={cn(
          "flex items-center rounded-full transition-all duration-500",
          "gap-0.5 sm:gap-1 md:gap-2",
          "px-1.5 sm:px-3 md:px-6 py-1.5 sm:py-2",
          "w-auto max-w-full",
          isScrolled
            ? "glass border border-border/50 shadow-lg"
            : "bg-background/70 border border-border/40 backdrop-blur-sm"
        )}
      >
        {/* Logo  */}
        <a
          href="#hero"
          className="font-mono text-[10px] sm:text-xs md:text-base font-bold text-primary hover:text-glow transition-colors shrink-0"
        >
          <span className="sm:hidden">~</span>
          <span className="hidden sm:inline">~/fitia</span>
        </a>

        <span className="text-border/40 shrink-0 mx-0.5 md:mx-2">|</span>

        {/* Nav items */}
        <div className="flex items-center gap-0 sm:gap-0.5 md:gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full font-mono transition-colors duration-200 whitespace-nowrap shrink-0",
                "px-1 sm:px-1.5 md:px-3",
                "py-0.5 sm:py-1",
                "text-[9px] sm:text-[10px] md:text-sm",
                activeSection === item.href
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {activeSection === item.href && (
                <motion.span
                  layoutId="active-section"
                  className="absolute inset-0 rounded-full bg-primary/10 border border-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{String(t("nav." + item.label))}</span>
            </a>
          ))}
        </div>

        <span className="text-border/40 shrink-0 mx-0.5 md:mx-2">|</span>

        {/* Langue */}
        <div className="shrink-0">
          <LanguageSwitcher />
        </div>
      </nav>
    </motion.header>
  );
}