"use client";

import { motion } from "framer-motion";
import { 
  Laptop, 
  GraduationCap, 
  Music, 
  Circle,  
  BarChart3, 
  ShieldCheck,
  BadgeCheck,
  type LucideIcon
} from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

const stats = [
  { value: "5",  key: "years_study" },
  { value: "4",   key: "projects_done" },
  { value: "25+", key: "tech_mastered" },
  { value: "3,8 M", key: "voters" },
];

const traits: { icon: LucideIcon; key: string }[] = [
  { icon: Laptop, key: "fullstack" },
  { icon: GraduationCap, key: "master2" },
  { icon: Music, key: "music" },
  { icon: Circle, key: "basketball" },
  { icon: BarChart3, key: "data" },
  { icon: ShieldCheck, key: "dataquality" },
  { icon: BadgeCheck, key: "open" },
];

export function AboutSection() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-sm">01.</span>
          <h2 className="text-3xl font-bold">{String(t("about.title"))}</h2>
          <div className="flex-1 h-px bg-border/50" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          <div className="space-y-6">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              {String(t("about.p1"))}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              {String(t("about.p2"))}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              {String(t("about.p3"))}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {traits.map((trait) => {
                const Icon = trait.icon;
                return (
                  <span
                    key={trait.key}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass text-sm text-muted-foreground border border-border/50"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="font-mono">{String(t("about.traits." + trait.key))}</span>
                  </span>
                );
              })}
            </motion.div>

          </div>

          {/* Colonne droite — stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "glass rounded-xl p-6 border border-border/50",
                  "hover:border-primary/30 hover:glow-sm transition-all duration-300"
                )}
              >
                <div className="text-4xl font-bold text-primary text-glow mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-mono">
                  {String(t("about.stats." + stat.key))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}