"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function HeroCard() {
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPhoto((prev) => !prev);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-md">

      <div className="absolute -inset-1 bg-primary/10 rounded-xl blur-xl" />

      <div className="relative glass rounded-xl overflow-hidden border border-border/50">

        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60 bg-muted/70">
          <span className="w-3 h-3 rounded-full bg-brand-300/90" />
          <span className="w-3 h-3 rounded-full bg-brand-500/90" />
          <span className="w-3 h-3 rounded-full bg-brand-700" />
          <span className="ml-2 text-xs font-mono text-muted-foreground">
            {showPhoto ? "photo.jpeg" : "profile.tsx"}
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setShowPhoto(false)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                !showPhoto ? "bg-primary" : "bg-border"
              }`}
            />
            <button
              onClick={() => setShowPhoto(true)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                showPhoto ? "bg-primary" : "bg-border"
              }`}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showPhoto ? (
        <motion.div
  key="photo"
  initial={{ opacity: 0, scale: 1.05 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.95 }}
  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  className="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden bg-black/40"
>
  <Image
    src="/photo.jpeg"
    fill
    alt="Fitia Sarobidy"
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-cover"
  />
</motion.div>
          ) : (
            <motion.div
              key="code"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 font-mono text-xs sm:text-sm space-y-1"
            >
              <div className="text-muted-foreground">
                <span className="text-accent">const</span>{" "}
                <span className="text-primary">developer</span> = {"{"}
              </div>
              <div className="pl-4 text-muted-foreground">
                name: <span className="text-accent">&apos;FITIA SAROBIDY&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">
                role: <span className="text-accent">&apos;Fullstack Developer&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">
                education: <span className="text-accent">&apos;Ingénieure en informatique&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">
                school: <span className="text-accent">&apos;ENI Fianarantsoa&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">
                internship: <span className="text-accent">&apos;CENI Madagascar&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">
                location: <span className="text-accent">&apos;Madagascar&apos;</span>,
              </div>
              <div className="pl-4 text-muted-foreground">stack: [</div>
              <div className="pl-8 text-muted-foreground">
                <span className="text-accent">&apos;React&apos;</span>,{" "}
                <span className="text-accent">&apos;Next.js&apos;</span>,{" "}
                <span className="text-accent">&apos;FastAPI&apos;</span>,
              </div>
              <div className="pl-8 text-muted-foreground">
                <span className="text-accent">&apos;Python&apos;</span>,{" "}
                <span className="text-accent">&apos;PHP&apos;</span>,{" "}
                <span className="text-accent">&apos;Power BI&apos;</span>
              </div>
              <div className="pl-4 text-muted-foreground">],</div>
              <div className="pl-4 text-muted-foreground">
                focus:{" "}
                <span className="text-accent">
                  &apos;Fiabilité des données &amp; applications web&apos;
                </span>
                ,
              </div>
              <div className="text-muted-foreground">{"}"}</div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}