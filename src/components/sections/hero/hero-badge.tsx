"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useI18n } from "@/i18n/context";

export function HeroBadge() {
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="inline-flex w-fit flex-wrap items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-muted-foreground"
    >
      <GraduationCap className="w-3.5 h-3.5 text-primary" />

      <span>{String(t("hero.badge_degree"))}</span>

      <span className="text-primary/50">·</span>

      <span className="inline-flex items-center gap-1.5 text-primary">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
        {String(t("hero.badge_status"))}
      </span>
    </motion.div>
  );
}
