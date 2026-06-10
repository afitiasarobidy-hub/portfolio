"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TerminalLine {
  type: "command" | "output" | "comment" | "success" | "error";
  content: string;
  delay: number;
}

const lines: TerminalLine[] = [
  { type: "comment",  content: "# whoami",                         delay: 0.2  },
  { type: "output",   content: "sarobidy — ai systems engineer",   delay: 0.5  },
  { type: "comment",  content: "# cat skills.txt",                 delay: 0.9  },
  { type: "success",  content: "→ DevOps · Kubernetes · Docker",   delay: 1.2  },
  { type: "success",  content: "→ FastAPI · Python · TypeScript",  delay: 1.5  },
  { type: "success",  content: "→ Linux · Arch · Hyprland",        delay: 1.8  },
  { type: "success",  content: "→ AI/ML · LLMs · RAG",             delay: 2.1  },
  { type: "comment",  content: "# uptime",                         delay: 2.5  },
  { type: "output",   content: "3 years · still learning",         delay: 2.8  },
  { type: "command",  content: "█",                                 delay: 3.1  },
];

const lineColors: Record<TerminalLine["type"], string> = {
  command: "text-primary animate-terminal-cursor",
  output:  "text-foreground",
  comment: "text-muted-foreground",
  success: "text-emerald-400/80",
  error:   "text-red-400/80",
};

export function HeroTerminal() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-md"
    >
      {/* Glow derrière la carte */}
      <div className="absolute -inset-1 bg-primary/10 rounded-xl blur-xl" />

      {/* Carte terminal */}
      <div className="relative glass rounded-xl overflow-hidden border border-border/50">

        {/* Barre de titre terminal */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-card/50">
          {/* Boutons macOS style */}
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />

          <span className="ml-2 text-xs font-mono text-muted-foreground">
            ~/portfolio — zsh
          </span>
        </div>

        {/* Contenu terminal */}
        <div className="p-4 space-y-1 font-mono text-sm">
          {lines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: line.delay }}
              className={cn("leading-relaxed", lineColors[line.type])}
            >
              {line.type === "command" ? (
                <span className="flex items-center gap-2">
                  <span className="text-primary">❯</span>
                  {line.content}
                </span>
              ) : (
                line.content
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}