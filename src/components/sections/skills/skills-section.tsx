"use client";

import { motion } from "framer-motion";
import {
  Keyboard,
  Palette,
  Server,
  Database,
  Brain,
  Wrench,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

interface SkillCategory {
  id: string;
  icon: LucideIcon;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    id: "languages",
    icon: Keyboard,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Python",
      "PHP",
    ],
  },
  {
    id: "frontend",
    icon: Palette,
    skills: [
      "React.js",
      "Next.js",
      "TailwindCSS",
      "Vite",
      "Recharts",
      "Leaflet",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    icon: Server,
    skills: [
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "Flask",
      "Django",
      "Express.js",
    ],
  },
  {
    id: "database",
    icon: Database,
    skills: [
      "MySQL",
      "PostgreSQL",
      "Oracle Database",
      "SQL Developer",
    ],
  },
  {
    id: "ai-data",
    icon: Brain,
    skills: [
      "OpenAI API",
      "Power BI",
      "pandas",
      "numpy",
      "Excel avancé",
    ],
  },
  {
    id: "security",
    icon: ShieldCheck,
    skills: [
      "JWT",
      "bcrypt",
      "pytest",
    ],
  },
  {
    id: "tools",
    icon: Wrench,
    skills: [
      "Git / GitHub",
      "VS Code",
      "WebSockets",
      "Socket.io",
      "MERISE",
      "UML",
      "Visual Paradigm",
      "Scrum",
      "Trello",
    ],
  },
];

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
          <span className="font-mono text-primary text-sm">03.</span>
          <h2 className="text-3xl font-bold">{String(t("skills.title"))}</h2>
          <div className="flex-1 h-px bg-border/50" />
        </motion.div>

        {/* Grid des catégories */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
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
                  <Icon className="w-5 h-5 text-primary" />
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
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={itemVariants}
                      className={cn(
                        "inline-flex items-center px-3 py-1.5 rounded-lg",
                        "border border-primary/20 bg-primary/5 text-xs font-mono font-medium text-foreground",
                        "transition-colors duration-200 cursor-default hover:bg-primary/10 hover:border-primary/40"
                      )}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}