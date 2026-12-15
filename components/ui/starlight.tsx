"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number; // 0..1
  y: number; // 0..1
  r: number; // radius px
  base: number; // base alpha
  speed: number; // twinkle speed
  phase: number;
  gold: boolean;
  spark: boolean; // larger star with a 4-point twinkle flare
}

// Subtle twinkling starfield. Cheap by design: ~70 dots, no lines, no blur/shadows,
// ~24fps cap, paused when off-screen or tab hidden, static for reduced motion.
export function Starlight({ className = "", count = 230 }: { className?: string; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() < 0.12 ? Math.random() * 0.8 + 1.3 : Math.random() * 0.8 + 0.6,
      base: Math.random() * 0.45 + 0.5,
      speed: Math.random() * 0.8 + 0.3,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.25,
      spark: false,
    }));
    // a handful of brighter sparkles with a slow cross-shaped flare
    for (let i = 0; i < 16; i++) {
      stars[i].spark = true;
      stars[i].r = Math.random() * 0.6 + 1.2;
      stars[i].speed = Math.random() * 0.5 + 0.35;
    }

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = reduce ? s.base : s.base * (0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase));
        ctx.fillStyle = s.gold ? `rgba(245,213,138,${a})` : `rgba(255,255,255,${a})`;
        ctx.fillRect(s.x * w - s.r, s.y * h - s.r, s.r * 2, s.r * 2);
        if (s.spark) {
          // flare only while the star is near its brightest
          const f = reduce ? 0.5 : Math.max(0, Math.sin(t * 0.001 * s.speed + s.phase));
          const len = 3 + f * 9;
          const cx = s.x * w;
          const cy = s.y * h;
          ctx.fillStyle = s.gold ? `rgba(245,213,138,${0.55 * f})` : `rgba(255,255,255,${0.5 * f})`;
          ctx.fillRect(cx - len, cy - 0.5, len * 2, 1);
          ctx.fillRect(cx - 0.5, cy - len, 1, len * 2);
        }
      }
    };

    resize();
    draw(0);
    if (reduce) {
      window.addEventListener("resize", () => { resize(); draw(0); });
      return;
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 42) return; // ~24fps
      last = t;
      draw(t);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    const onResize = () => { resize(); draw(last); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);
    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
