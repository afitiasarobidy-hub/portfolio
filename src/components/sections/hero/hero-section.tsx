"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Mail } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { HeroBadge } from "./hero-badge";
import { HeroCard } from "./hero-card";
import { cn } from "@/lib/utils";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 sm:py-24"
    >
      <div
        className="absolute inset-0 glow-bg-top pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

        <div className="flex flex-col gap-5 sm:gap-6">

          <HeroBadge />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none">
              <span className="text-foreground">FITIA</span>
              <br />
              <span className="text-primary text-glow">SAROBIDY</span>
            </h1>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:text-sm text-muted-foreground pt-2">
              <span className="text-primary">{">"}</span>
              <span>{String(t("hero.role"))}</span>
              <span className="text-border">·</span>
              <span>{String(t("hero.education"))}</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md"
          >
            {String(t("hero.description"))}{" "}
            <span className="text-foreground/80">
              {String(t("hero.education_detail"))}
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row flex-wrap gap-3"
          >
            <a
              href="#projects"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg",
                "bg-primary text-primary-foreground font-medium text-sm",
                "hover:bg-primary/90 transition-colors duration-200",
                "glow-sm hover:glow-md"
              )}
            >
              {String(t("hero.cta_projects"))}
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg",
                "glass text-foreground font-medium text-sm",
                "hover:bg-card/80 transition-colors duration-200"
              )}
            >
              {String(t("hero.cta_contact"))}
            </a>

            <a
              href="/CV_FITIA_SAROBIDY.pdf"
              download="CV_Fitia_Sarobidy.pdf"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg",
                "border border-primary/40 text-primary font-medium text-sm font-mono",
                "hover:bg-primary/10 hover:border-primary/60 transition-all duration-200"
              )}
            >
              <ArrowDown className="w-4 h-4" />
              {String(t("hero.cta_cv"))}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <span className="text-xs font-mono text-muted-foreground">
              {String(t("hero.social_label"))}
            </span>

            <a
              href="https://github.com/afitiasarobidy-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>

            <a
              href="https://www.linkedin.com/in/adelaïde-euphrasie-fitia-sarobidy-0105743b6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>

            <a
              href="mailto:afitiasarobidy@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>

        </div>

        {/* Card visible sur tous les écrans, centrée sur mobile */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <HeroCard />
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-muted-foreground">{String(t("scroll"))}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-linear-to-b from-primary/60 to-transparent"
        />
      </motion.div>

    </section>
  );
}