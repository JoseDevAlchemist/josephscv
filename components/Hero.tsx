"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/projects";

export function Hero({ hasMedia }: { hasMedia: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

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

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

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
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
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
      {hasMedia && (
        <button
          type="button"
          className="hero-pause"
          onClick={togglePlayback}
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
          >
            {playing ? (
              <>
                <rect x="3" y="2" width="3.5" height="12" rx="0.5" />
                <rect x="9.5" y="2" width="3.5" height="12" rx="0.5" />
              </>
            ) : (
              <path d="M4 2.5v11l9-5.5-9-5.5Z" />
            )}
          </svg>
        </button>
      )}
    </section>
  );
}
