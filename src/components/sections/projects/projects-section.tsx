"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

type ProjectCategory = "fullstack" | "ai" | "data";

const filters: { value: ProjectCategory | "all"; key: string }[] = [
  { value: "all", key: "all" },
  { value: "fullstack", key: "fullstack" },
  { value: "ai", key: "ai" },
  { value: "data", key: "data" },
];

interface ProjectData {
  stack: string[];
  category: ProjectCategory;
  status: "production" | "development";
  github?: string;
  video?: string;
  carousel?: { src: string; alt: string }[];
  featured?: boolean;
  year: number;
  hasBadge?: boolean;
  code: "private" | "confidential";
  highlights?: string[];
}

const projectsData: Record<string, ProjectData> = {
  project4: {
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "React",
      "TypeScript",
      "Vite",
      "TailwindCSS",
      "Recharts",
      "Leaflet",
      "Oracle Database XE",
      "JWT",
      "bcrypt",
      "pytest",
      "UML",
      "Scrum",
    ],
    category: "fullstack",
    status: "production",
    featured: true,
    year: 2026,
    hasBadge: true,
    code: "confidential",
    highlights: ["h1", "h2", "h3", "h4"],
    carousel: [
      { src: "/ceni-dashboard.png", alt: "i1" },
      { src: "/ceni-doublons.png", alt: "i2" },
      { src: "/ceni-anomalies.png", alt: "i3" },
      { src: "/ceni-electeurs.png", alt: "i4" },
      { src: "/ceni-bureau-vote.png", alt: "i5" },
    ],
  },
  project1: {
    stack: ["HTML", "CSS", "JavaScript", "PHP", "TailwindCSS", "MySQL", "UML"],
    category: "fullstack",
    status: "production",
    featured: true,
    year: 2024,
    code: "private",
    carousel: [
      { src: "/note.png", alt: "i1" },
      { src: "/ecolage.png", alt: "i2" },
      { src: "/rapport.png", alt: "i3" },
    ],
  },
  project2: {
    stack: ["React", "TypeScript", "FastAPI", "Python", "TailwindCSS", "MySQL", "SQLAlchemy", "Docker", "shadcn/ui"],
    category: "ai",
    status: "development",
    video: "/Taskflow.mp4",
    code: "private",
    featured: true,
    year: 2025,
  },
  project3: {
    stack: ["Power BI", "Excel", "pandas", "numpy", "Python"],
    category: "data",
    status: "production",
    year: 2025,
    featured: true,
    code: "private",
    carousel: [
      { src: "/dashboard.png", alt: "i1" },
    ],
  },
};

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { t } = useI18n();

  const projectKeys = ["project4", "project1", "project2", "project3"];

  const filteredProjects = projectKeys.filter((key) => {
    if (activeFilter === "all") return true;
    return projectsData[key].category === activeFilter;
  });

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-primary text-sm">04.</span>
          <h2 className="text-3xl font-bold">{String(t("projects.title"))}</h2>
          <div className="flex-1 h-px bg-border/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-mono font-medium",
                "border transition-all duration-300",
                activeFilter === filter.value
                  ? "bg-primary/15 text-primary border-primary/40"
                  : "bg-transparent text-muted-foreground border-border/30 hover:border-border/60 hover:text-foreground"
              )}
            >
              {String(t("projects.filters." + filter.key))}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((key, index) => {
              const data = projectsData[key];
              const title = String(t("projects." + key + ".title"));
              const description = String(t("projects." + key + ".description"));

              return (
                <ProjectCard
                  key={key}
                  title={title}
                  description={description}
                  stack={data.stack}
                  category={data.category}
                  status={data.status}
                  github={data.github}
                  video={data.video}
                  carousel={data.carousel?.map((img) => ({
                    src: img.src,
                    alt: String(t("projects." + key + ".images." + img.alt)),
                  }))}
                  code={data.code}
                  videoLabel={data.video ? String(t("projects." + key + ".images.video")) : undefined}
                  featured={data.featured}
                  year={data.year}
                  index={index}
                  badge={data.hasBadge ? String(t("projects." + key + ".badge")) : undefined}
                  highlights={data.highlights?.map((h) =>
                    String(t("projects." + key + ".highlights." + h))
                  )}
                  highlightsLabel={String(t("projects.highlights_label"))}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground font-mono py-12"
          >
            {String(t("projects.no_results"))}
          </motion.p>
        )}
      </div>
    </section>
  );
}