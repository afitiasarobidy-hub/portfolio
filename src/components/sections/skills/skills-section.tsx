"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

type SkillLevel = "expert" | "advanced" | "intermediate";

interface Skill {
  name: string;
  level: SkillLevel;
}

interface SkillCategory {
  id: string;
  icon: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    id: "languages",
    icon: "⌨️",
    skills: [
      { name: "HTML", level: "advanced" },
      { name: "CSS", level: "advanced" },
      { name: "JavaScript", level: "intermediate" },
      { name: "TypeScript", level: "intermediate" },
      { name: "Python", level: "intermediate" },
      { name: "PHP", level: "intermediate" },
    ],
  },
  {
    id: "frontend",
    icon: "🎨",
    skills: [
      { name: "React.js", level: "intermediate" },
      { name: "Next.js", level: "intermediate" },
      { name: "TailwindCSS", level: "intermediate" },
      { name: "Framer Motion", level: "intermediate" },
    ],
  },
  {
    id: "backend",
    icon: "⚡",
    skills: [
      { name: "FastAPI", level: "intermediate" },
      { name: "Flask", level: "intermediate" },
      { name: "Django", level: "intermediate" },
      { name: "Express.js", level: "intermediate" },
    ],
  },
  {
    id: "database",
    icon: "🗄️",
    skills: [
      { name: "MySQL", level: "advanced" },
      { name: "PostgreSQL", level: "intermediate" },
    ],
  },
  {
    id: "ai-data",
    icon: "📊",
    skills: [
      { name: "OpenAI API", level: "intermediate" },
      { name: "Power BI", level: "intermediate" },
      { name: "pandas", level: "intermediate" },
      { name: "numpy", level: "intermediate" },
      { name: "Excel avancé", level: "advanced" },
    ],
  },
  {
    id: "tools",
    icon: "🛠️",
    skills: [
      { name: "Git", level: "intermediate" },
      { name: "WebSockets", level: "intermediate" },
      { name: "Socket.io", level: "intermediate" },
      { name: "MERISE", level: "advanced" },
      { name: "UML", level: "advanced" },
      { name: "Agile", level: "intermediate" },
    ],
  },
];

const levelConfig: Record<
  SkillLevel,
  { className: string; dotClass: string }
> = {
  expert: {
    className:
      "bg-primary/15 text-primary border-primary/30 hover:bg-primary/25 hover:glow-sm",
    dotClass: "bg-primary",
  },
  advanced: {
    className:
      "bg-accent/15 text-accent border-accent/30 hover:bg-accent/25",
    dotClass: "bg-accent",
  },
  intermediate: {
    className:
      "bg-muted/40 text-muted-foreground border-border/50 hover:bg-muted/60",
    dotClass: "bg-muted-foreground",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function SkillsSection() {
  const { t } = useI18n();

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-sm">02.</span>
          <h2 className="text-3xl font-bold">{String(t("skills.title"))}</h2>
          <div className="flex-1 h-px bg-border/50" />
        </motion.div>

        {/* Légende des niveaux */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-12"
        >
          <span className="text-xs font-mono text-muted-foreground mr-2">
            {String(t("skills.level_label"))}:
          </span>
          {(["expert", "advanced", "intermediate"] as SkillLevel[]).map(
            (level) => (
              <span
                key={level}
                className="inline-flex items-center gap-1.5 text-xs font-mono"
              >
                <span
                  className={cn("w-2 h-2 rounded-full", levelConfig[level].dotClass)}
                />
                <span className="text-muted-foreground">
                  {String(t("skills.levels." + level))}
                </span>
              </span>
            )
          )}
        </motion.div>

        {/* Grid des catégories */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: catIndex * 0.1,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="glass rounded-xl p-6 border border-border/50 hover:border-primary/20 transition-colors duration-300"
            >
              {/* Titre de catégorie */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/30">
                <span className="text-xl">{category.icon}</span>
                <h3 className="font-mono text-sm font-semibold text-foreground uppercase tracking-wider">
                  {String(t("skills.categories." + category.id))}
                </h3>
              </div>

              {/* Liste des skills */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => {
                  const config = levelConfig[skill.level];
                  return (
                    <motion.span
                      key={skill.name}
                      variants={itemVariants}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
                        "border text-xs font-mono font-medium",
                        "transition-all duration-200 cursor-default",
                        config.className
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full", config.dotClass)} />
                      {skill.name}
                    </motion.span>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}