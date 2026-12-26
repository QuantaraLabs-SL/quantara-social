"use client";

import { useEffect, useRef, useState } from "react";
import { StartProjectButton } from "@/components/StartProjectButton";
import { slides } from "@/lib/content";

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [reelOpen, setReelOpen] = useState(false);
  const reelRef = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const slide = slides[current];

  function change(step: number) {
    setCurrent((value) => (value + step + slides.length) % slides.length);
  }

  function openReel() {
    setReelOpen(true);
    reelRef.current?.showModal();
  }

  useEffect(() => {
    const dialog = reelRef.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <section
      className="hero"
      aria-label="Creative showcase"
      onTouchStart={(event) => {
        startX.current = event.touches[0].clientX;
        startY.current = event.touches[0].clientY;
      }}
      onTouchEnd={(event) => {
        if (startX.current == null || startY.current == null) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - startX.current;
        const dy = touch.clientY - startY.current;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) {
          change(dx < 0 ? 1 : -1);
        }
        startX.current = null;
        startY.current = null;
      }}
    >
      <div className={`back${current !== 0 ? " alt" : ""}`}>
        <img
          src={slide.src}
          alt={current === 0 ? slides[0].heroAlt : slide.alt}
          fetchPriority="high"
        />
      </div>
      <div className="intro">
        <h1>
          Built for
          <br />
          <em>attention.</em>
        </h1>
        <p>
          We’re a social-first creative agency building brands through strategy,
          content and paid media.
        </p>
        <div className="actions">
          <StartProjectButton className="pill">Start a project</StartProjectButton>
          <button id="watch" type="button" onClick={openReel}>
            <b></b>Play showreel
          </button>
        </div>
      </div>
      <div className="slides">
        <span id="count" aria-live="polite">
          0{current + 1}
        </span>
        <span className="track">
          <i style={{ width: `${(current + 1) * 25}%` }}></i>
        </span>
        04
        <button
          aria-label="Previous visual"
          id="prev"
          type="button"
          onClick={() => change(-1)}
        >
          ‹
        </button>
        <button
          aria-label="Next visual"
          id="next"
          type="button"
          onClick={() => change(1)}
        >
          ›
        </button>
      </div>
      <dialog
        ref={reelRef}
        className="movie"
        aria-labelledby="reel-title"
        onClose={() => setReelOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close"
          onClick={() => reelRef.current?.close()}
        >
          ×
        </button>
        <div className="dialog-body">
          {reelOpen ? (
            <video
              playsInline
              controls
              autoPlay
              muted
              aria-label="Silent studio concept montage"
              src="/assets/reel.mp4"
            />
          ) : null}
          <h3 id="reel-title">Quantara Social · Concept reel</h3>
        </div>
      </dialog>
    </section>
  );
}
