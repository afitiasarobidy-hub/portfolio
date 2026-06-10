export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  status: "production" | "development" | "archived";
  github?: string;
  live?: string;
  featured: boolean;
  year: number;
}

export type ProjectCategory =
  | "devops"
  | "ai"
  | "fullstack"
  | "infrastructure"
  | "security";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: "expert" | "advanced" | "intermediate";
}

export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "devops"
  | "ai"
  | "security"
  | "linux";

export interface NavItem {
  label: string;
  href: string;
}