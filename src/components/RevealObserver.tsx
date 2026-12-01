"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal, .reveal-media")
    );

    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealIo.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    for (const el of revealEls) {
      revealIo.observe(el);
    }

    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[data-autoplay-visible]")
    );

    const videoIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    for (const video of videos) {
      videoIo.observe(video);
    }

    return () => {
      revealIo.disconnect();
      videoIo.disconnect();
    };
  }, []);

  return null;
}
