"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/lib/projects";

export function Hero({ hasMedia }: { hasMedia: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!hasMedia) return;
    const video = videoRef.current;
    if (!video) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    video.play().catch(() => {});

    function onChange(event: MediaQueryListEvent) {
      if (event.matches) {
        video?.pause();
      } else {
        video?.play().catch(() => {});
      }
    }

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [hasMedia]);

  return (
    <section
      className={hasMedia ? "hero hero-media" : "hero"}
      style={
        hasMedia
          ? { backgroundImage: "url(/media/hero-poster.jpg)" }
          : undefined
      }
    >
      {hasMedia && (
        <video
          ref={videoRef}
          className="hero-video"
          src="/media/hero-keyboard.mp4"
          poster="/media/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      {hasMedia && <div className="hero-overlay" aria-hidden="true" />}
      <div className="container hero-inner">
        <h1>Joseph Karuga</h1>
        <p>
          I build websites and systems that help businesses sell and stay
          organised.
        </p>
        <div className="button-row">
          <a className="button button-primary" href="#work">
            See my work
          </a>
          <a
            className="button"
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp me
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
