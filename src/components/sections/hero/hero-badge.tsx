"use client";

import { motion } from "framer-motion";

export function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-muted-foreground"
    >
      {/* Point orange — étudiante en cours */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>

      <span>Master 2 Informatique</span>

      <span className="text-primary/50">·</span>

      <span className="text-primary">ENI Fianarantsoa</span>
    </motion.div>
  );
}