"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  useEffect(() => {

    if (typeof window === "undefined") return;

    const gridElement = document.querySelector(".bg-grid");
    if (gridElement) {
      gsap.to(gridElement, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 1, 
        },
      });
    }

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        {
          y: 40,
          opacity: 0.8,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 50%",
            scrub: 0.5,
          },
        }
      );
    });

    const sectionHeaders = document.querySelectorAll("section > div > div:first-child");
    sectionHeaders.forEach((header) => {
      gsap.fromTo(
        header,
        {
          x: -30,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: header,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}