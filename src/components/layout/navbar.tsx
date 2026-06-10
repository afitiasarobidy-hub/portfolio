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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) =>
      document.querySelector(item.href)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection("#" + entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 pt-4"
    >
      <nav
        className={cn(
          "flex items-center gap-1 px-4 py-2 rounded-full transition-all duration-500",
          isScrolled
            ? "glass border border-border/50 shadow-lg"
            : "bg-transparent"
        )}
      >
        <a
          href="#hero"
          className="font-mono text-sm font-bold text-primary mr-4 hover:text-glow transition-colors"
        >
          ~/fitia
        </a>

        <span className="text-border/50 mr-4">|</span>

        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "relative px-3 py-1.5 rounded-full text-xs font-mono transition-colors duration-200",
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

        <span className="text-border/50 mx-2">|</span>

        <LanguageSwitcher />
      </nav>
    </motion.header>
  );
}