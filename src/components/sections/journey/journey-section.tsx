"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  BookOpen,
  School,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

const items: { key: string; icon: LucideIcon; current?: boolean }[] = [
  { key: "internship", icon: Briefcase, current: true },
  { key: "master", icon: GraduationCap, current: true },
  { key: "licence", icon: BookOpen },
  { key: "bac", icon: School },
];

export function JourneySection() {
  const { t } = useI18n();

  return (
    <section id="journey" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-sm">02.</span>
          <h2 className="text-3xl font-bold">{String(t("journey.title"))}</h2>
          <div className="flex-1 h-px bg-border/50" />
        </motion.div>

        <ol className="relative ml-4 md:ml-6 border-l border-border/50 space-y-10">
          {items.map((item, index) => {
            const Icon = item.icon;
            const base = "journey.items." + item.key;
            return (
              <motion.li
                key={item.key}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="relative pl-10 md:pl-12"
              >
                <span
                  className={cn(
                    "absolute -left-4 top-1 w-8 h-8 rounded-full flex items-center justify-center",
                    "border bg-background",
                    item.current
                      ? "border-primary/60 text-primary glow-sm"
                      : "border-border/60 text-muted-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                </span>

                <div
                  className={cn(
                    "glass rounded-xl p-5 border transition-colors duration-300",
                    item.current
                      ? "border-primary/25 hover:border-primary/40"
                      : "border-border/50 hover:border-primary/20"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <span className="font-mono text-xs text-primary">
                      {String(t(base + ".period"))}
                    </span>
                    {item.current && index === 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-[10px] font-mono uppercase text-primary">
                        {String(t("journey.current"))}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {String(t(base + ".title"))}
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground mb-2">
                    {String(t(base + ".place"))}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {String(t(base + ".description"))}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
