"use client";

import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 140;
const MAX_DISTANCE = 45;
const MOUSE_RADIUS = 80;

type Particle = {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  glow: number;
};

/** Gold particle constellation that traces a tooth outline and parts around the cursor. */
export default function ConstellationTooth({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -1000, y: -1000 };
    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;

    const sample = (t: number) => {
      const scale = Math.min(w, h) / 2.6;
      const cx = w / 2;
      const cy = h / 2 - 10;
      const angle = t * 2 * Math.PI;
      const r = 1.1 + 0.35 * Math.cos(2 * angle) - 0.25 * Math.sin(4 * angle);
      const x = cx + r * Math.cos(angle) * scale * 0.75;
      let y = cy + r * Math.sin(angle) * scale * 0.95;
      // Dip in the top centre for the crown cusps
      if (angle > Math.PI * 0.3 && angle < Math.PI * 0.7) {
        y += 18 * Math.sin(((angle - Math.PI * 0.3) / 0.4) * Math.PI);
      }
      return { x, y };
    };

    const build = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const p = sample(i / PARTICLE_COUNT);
        const bx = p.x + (Math.random() - 0.5) * 35;
        const by = p.y + (Math.random() - 0.5) * 35;
        return {
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 1.5 + 1,
          glow: Math.random() * 0.5 + 0.5,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      draw();
    };

    const step = () => {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.x += (p.baseX - p.x) * 0.02;
        p.y += (p.baseY - p.y) * 0.02;

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const d = Math.hypot(mdx, mdy);
        if (d < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - d) / MOUSE_RADIUS;
          const a = Math.atan2(mdy, mdx);
          p.x += Math.cos(a) * force * 4;
          p.y += Math.sin(a) * force * 4;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - dist / MAX_DISTANCE) * 0.45})`;
            ctx.stroke();
          }
        }
      }

      ctx.shadowBlur = 8;
      ctx.shadowColor = "#D4AF37";
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.glow})`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      if (visible && !document.hidden) {
        step();
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    if (!reduceMotion) {
      window.addEventListener("mousemove", onMove);
      document.addEventListener("mouseleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
