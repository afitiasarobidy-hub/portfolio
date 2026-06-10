"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "about",    href: "#about"    },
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
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-2 sm:px-4 pt-2"
    >
      <nav
        className={cn(
          "flex items-center gap-0.5 sm:gap-1 rounded-full transition-all duration-500",
          "px-2 sm:px-3 py-1.5",
          "w-auto max-w-none",
          isScrolled
            ? "glass border border-border/50 shadow-lg"
            : "bg-black/30 border border-border/20"
        )}
      >
        {/* Logo */}
        <a
          href="#hero"
          className="font-mono text-[10px] sm:text-[11px] font-bold text-primary hover:text-glow transition-colors shrink-0"
        >
          ~/fitia
        </a>

        <span className="text-border/40 shrink-0 mx-0.5 sm:mx-1">|</span>

        {/* Nav items */}
        <div className="flex items-center gap-0 sm:gap-0.5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative px-1.5 sm:px-2 py-1 rounded-full font-mono transition-colors duration-200 whitespace-nowrap",
                "text-[9px] sm:text-[10px] md:text-[11px]",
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

        <span className="text-border/40 shrink-0 mx-0.5 sm:mx-1">|</span>

        {/* Langue */}
        <div className="shrink-0">
          <LanguageSwitcher />
        </div>
      </nav>
    </motion.header>
  );
}