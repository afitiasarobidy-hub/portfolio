"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Check, Briefcase, Images, PlayCircle, Lock, type LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";
import { useState, useEffect, useCallback } from "react";

type ProjectStatus = "production" | "development" | "archived";
type ProjectCategory = "devops" | "ai" | "fullstack" | "infrastructure" | "security" | "data";

interface CarouselImage {
  src: string;
  alt?: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  github?: string;
  video?: string;
  videoLabel?: string;
  carousel?: CarouselImage[];
  featured?: boolean;
  year: number;
  index: number;
  badge?: string;
  highlights?: string[];
  highlightsLabel?: string;
  placeholderIcon?: LucideIcon;
  code?: "private" | "confidential";
}

const categoryColors: { [key: string]: string } = {
  devops: "text-cyan-800",
  ai: "text-accent",
  fullstack: "text-primary",
  infrastructure: "text-blue-800",
  security: "text-destructive",
  data: "text-stone-600",
};

export function ProjectCard({
  title,
  description,
  stack,
  category,
  year,
  index,
  github,
  video,
  videoLabel,
  carousel,
  featured,
  badge,
  highlights,
  highlightsLabel,
  placeholderIcon: PlaceholderIcon,
  code,
}: ProjectCardProps) {
  const { t } = useI18n();
  const categoryColor = categoryColors[category];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const nextSlide = useCallback(() => {
    if (carousel) {
      setCurrentSlide((prev) => (prev + 1) % carousel.length);
    }
  }, [carousel]);

  const prevSlide = useCallback(() => {
    if (carousel) {
      setCurrentSlide((prev) => (prev - 1 + carousel.length) % carousel.length);
    }
  }, [carousel]);

  useEffect(() => {
    if (!carousel || carousel.length <= 1 || isPaused) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [carousel, isPaused, nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextLightbox = useCallback(() => {
    if (carousel) {
      setLightboxIndex((prev) => (prev + 1) % carousel.length);
    }
  }, [carousel]);

  const prevLightbox = useCallback(() => {
    if (carousel) {
      setLightboxIndex((prev) => (prev - 1 + carousel.length) % carousel.length);
    }
  }, [carousel]);

  // Combine carousel images + video 
  const mediaItems = [
    ...(carousel ? carousel.map((c) => ({ type: "image" as const, src: c.src, alt: c.alt ?? title })) : []),
    ...(video ? [{ type: "video" as const, src: video, alt: videoLabel ?? title }] : []),
  ];

  const hasMedia = (carousel && carousel.length > 0) || video;

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1] as const,
        }}
        className={cn(
          "group relative glass rounded-xl overflow-hidden",
          "border border-border/50 hover:border-primary/30",
          "transition-all duration-500",
          featured && "lg:col-span-2 lg:row-span-2"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "h-64 lg:h-80" : "h-48"
          )}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-accent/5 to-transparent" />
          <div className="absolute inset-0 opacity-30 bg-grid-sm" />

          {/* CAROUSEL IMAGES */}
          {carousel && carousel.length > 0 && (
            <>
              {carousel.map((slide, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{
                    opacity: i === currentSlide ? 1 : 0,
                    scale: i === currentSlide ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 cursor-pointer"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt ?? title}
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
              ))}

              <div className="absolute inset-0 bg-black/5" />

              {carousel.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevSlide();
                    }}
                    className={cn(
                      "absolute left-3 top-1/2 -translate-y-1/2 z-20",
                      "w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm",
                      "flex items-center justify-center text-white",
                      "hover:bg-black/70 transition-all duration-200",
                      "opacity-0 group-hover:opacity-100"
                    )}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextSlide();
                    }}
                    className={cn(
                      "absolute right-3 top-1/2 -translate-y-1/2 z-20",
                      "w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm",
                      "flex items-center justify-center text-white",
                      "hover:bg-black/70 transition-all duration-200",
                      "opacity-0 group-hover:opacity-100"
                    )}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {carousel.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                  {carousel.map((_, i) => (
                    <button
                      key={i}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(i);
                      }}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === currentSlide
                          ? "w-6 bg-primary"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      )}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* VIDEO */}
          {video && !carousel && (
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => openLightbox(mediaItems.length - 1)}
            >
              <video
                src={video}
                aria-label={videoLabel ?? title}
                className="w-full h-full object-cover"
                muted
                loop
                playsInline
                preload="metadata"
                autoPlay
              />
              {/* Overlay subtil pour indiquer que c'est une vidéo */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
            </div>
          )}

          {/* Fallback si aucun media */}
          {!hasMedia && (
            <>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-primary/5" />
              {PlaceholderIcon && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute w-40 h-40 rounded-full bg-primary/15 blur-3xl" />
                  <div className="relative flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl glass border border-primary/30 flex items-center justify-center glow-sm group-hover:scale-105 transition-transform duration-500">
                      <PlaceholderIcon className="w-10 h-10 text-primary" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground tracking-wider uppercase">
                      {title}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}

          {badge && (
            <div className="absolute top-4 left-4 z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-primary bg-card/95 border border-primary/30 shadow-sm px-2.5 py-1 rounded-full backdrop-blur-sm">
                <Briefcase className="w-3 h-3" />
                {badge}
              </span>
            </div>
          )}

          <div className="absolute top-4 right-4 z-10">
            <span className="text-xs font-mono text-foreground bg-card/90 border border-border/50 px-2 py-1 rounded-full">
              {year}
            </span>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            <span className={cn("text-xs font-mono uppercase", categoryColor)}>
              {String(t("projects.categories." + category))}
            </span>
          </div>

          <p
            className={cn(
              "text-sm text-muted-foreground leading-relaxed",
              !highlights && "line-clamp-2"
            )}
          >
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <div className="pt-1">
              {highlightsLabel && (
                <p className="text-xs font-mono uppercase text-primary/80 mb-2">
                  {highlightsLabel}
                </p>
              )}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-muted/50 border border-border/30 text-xs font-mono text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(mediaItems.length > 0 || code) && (
          <div className="mx-5 mb-5 pt-4 border-t border-border/40 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            {mediaItems.length > 0 && (
              <button
                type="button"
                onClick={() => openLightbox(0)}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                {carousel && carousel.length > 0 ? (
                  <>
                    <Images className="w-4 h-4" />
                    {carousel.length === 1
                      ? String(t("projects.media.image"))
                      : String(t("projects.media.images")).replace("{n}", String(carousel.length))}
                  </>
                ) : (
                  <>
                    <PlayCircle className="w-4 h-4" />
                    {String(t("projects.media.video"))}
                  </>
                )}
              </button>
            )}
            {code && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                <Lock className="w-3.5 h-3.5" />
                {String(t("projects.code." + code))}
                {code === "private" && (
                  <>
                    <span aria-hidden="true">·</span>
                    <a href="#contact" className="text-primary hover:underline underline-offset-4">
                      {String(t("projects.code.contact"))}
                    </a>
                  </>
                )}
              </span>
            )}
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.article>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && mediaItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {mediaItems.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevLightbox();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextLightbox();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {mediaItems[lightboxIndex].type === "image" ? (
                <img
                  src={mediaItems[lightboxIndex].src}
                  alt={mediaItems[lightboxIndex].alt}
                  className="max-w-full max-h-[85vh] object-contain rounded-lg"
                />
              ) : (
                <video
                  src={mediaItems[lightboxIndex].src}
                  aria-label={mediaItems[lightboxIndex].alt}
                  className="max-w-full max-h-[85vh] object-contain rounded-lg"
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </motion.div>

            {mediaItems.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {mediaItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(i);
                    }}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === lightboxIndex
                        ? "w-8 bg-primary"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    )}
                  />
                  ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}