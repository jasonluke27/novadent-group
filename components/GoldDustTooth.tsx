"use client";

import { useEffect, useRef, useState } from "react";
import points from "@/components/gold-dust-tooth.json";

// ~1,000 gold particles on one Canvas 2D that assemble into the Novadent tooth, then breathe.
// Points come from scripts/sample-tooth.mjs: [x, y, brightness], all 0..1.
const ASSEMBLE_MS = 2500;
const MAX_DELAY = 0.35; // fraction of ASSEMBLE_MS the latest particle waits before moving
const SETTLED_FRAME_MS = 1000 / 30;
const SPRITE_SHADES = ["#8a6a14", "#b8932a", "#d4af37", "#f3dc8a"]; // folds -> highlights

const easeOut = (t: number) => 1 - (1 - t) ** 3;

function makeSprites(size: number) {
  return SPRITE_SHADES.map((color) => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, color);
    grad.addColorStop(0.55, color);
    grad.addColorStop(1, "transparent");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  });
}

export function GoldDustTooth({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let size = 0;
    let dpr = 1;
    let sprites: HTMLCanvasElement[] = [];
    let dot = 0;

    // Fixed per-particle randomness so the wave and breathing are stable between frames.
    const parts = (points as number[][]).map(([x, y, b]) => {
      const side = Math.random() < 0.5 ? -0.25 : 1.25;
      const fromBelow = Math.random() < 0.55;
      return {
        x, y, b,
        sx: fromBelow ? Math.random() * 1.2 - 0.1 : side + Math.random() * 0.15,
        sy: fromBelow ? 1.15 + Math.random() * 0.2 : Math.random() * 1.1,
        // Builds in a wave from the ribbon (lower middle) outward.
        delay: Math.min(1, Math.hypot(x - 0.5, y - 0.72) / 0.8) * MAX_DELAY * 0.7 + Math.random() * MAX_DELAY * 0.3,
        phase: Math.random() * Math.PI * 2,
        shade: Math.min(3, Math.floor(b * 4)),
      };
    });

    const resize = () => {
      size = el.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = cv.height = Math.round(size * dpr);
      dot = Math.max(3, size * 0.011) * dpr * 2;
      sprites = makeSprites(Math.ceil(dot));
    };

    const draw = (now: number, elapsed: number) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const px = size * dpr;
      const t = now / 1000;
      for (const p of parts) {
        const prog = easeOut(Math.min(1, Math.max(0, (elapsed / ASSEMBLE_MS - p.delay) / (1 - MAX_DELAY))));
        const settled = reduced ? 0 : prog;
        let x = p.sx + (p.x - p.sx) * prog;
        let y = p.sy + (p.y - p.sy) * prog;
        let alpha = 0.25 + 0.75 * prog;
        if (!reduced) {
          // 1-2px drift and a gentle brightness pulse once in place.
          x += (Math.sin(t * 0.9 + p.phase) * 1.5 * settled) / size;
          y += (Math.cos(t * 0.8 + p.phase * 1.3) * 1.5 * settled) / size;
          alpha *= 0.85 + 0.15 * Math.sin(t * 1.4 + p.phase) * settled + 0.15 * (1 - settled);
        }
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(sprites[p.shade], x * px - dot / 2, y * px - dot / 2);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    setReady(true);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0, ASSEMBLE_MS);
    });
    ro.observe(el);

    if (reduced) {
      draw(0, ASSEMBLE_MS);
      return () => ro.disconnect();
    }

    let raf = 0;
    let running = false;
    let visible = true;
    let start = 0;
    let last = 0;
    let paused = 0; // time spent paused, so assembly resumes instead of skipping ahead

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!start) start = now;
      const elapsed = now - start - paused;
      // After settling, 30fps is plenty for a 1-2px drift.
      if (elapsed > ASSEMBLE_MS && now - last < SETTLED_FRAME_MS) return;
      last = now;
      draw(now, elapsed);
    };
    let pausedAt = 0;
    const sync = () => {
      const shouldRun = visible && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        if (pausedAt) paused += performance.now() - pausedAt;
        pausedAt = 0;
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={wrap} role="img" aria-label="Novadent tooth logo" className={`aspect-square ${className}`}>
      {/* Static tooth until the canvas is up, so the hero is never empty and nothing shifts. */}
      {!ready && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/novadent-mark.png" alt="" className="absolute inset-0 h-full w-full opacity-40" />
      )}
      <canvas ref={canvas} aria-hidden="true" tabIndex={-1} className="block h-full w-full" />
    </div>
  );
}
