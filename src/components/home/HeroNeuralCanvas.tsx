"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
}

export function HeroNeuralCanvas({ energized = false }: { energized?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const energizedRef = useRef(energized);
  energizedRef.current = energized;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const nodes: NodePoint[] = [];
    const NODE_COUNT = 58;

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.4 + Math.random() * 0.8,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: 1.3 + Math.random() * 1.9,
          hue: i % 5 === 0 ? 158 : i % 2 === 0 ? 198 : 238, // Emerald, Cyan, Indigo
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft cursor light halo
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        grad.addColorStop(0, "rgba(56, 189, 248, 0.14)");
        grad.addColorStop(0.5, "rgba(99, 102, 241, 0.06)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const speedMult = energizedRef.current ? 2.6 : 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReduced) {
          n.x += n.vx * n.z * speedMult;
          n.y += n.vy * n.z * speedMult;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          // Subtle magnetic attraction towards cursor
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 210 && dist > 1) {
              const pull = ((210 - dist) / 210) * 0.55;
              n.x += (dx / dist) * pull;
              n.y += (dy / dist) * pull;
            }
          }
        }

        // Connect neighboring nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = energizedRef.current ? 165 : 135;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (energizedRef.current ? 0.34 : 0.2);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `hsla(${n.hue}, 90%, 68%, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Connect directly to cursor like an AI knowledge graph
        if (pointer.active) {
          const cdx = pointer.x - n.x;
          const cdy = pointer.y - n.y;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist < 185) {
            const calpha = (1 - cdist / 185) * 0.45;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${calpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw node star
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * n.z, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${n.hue}, 95%, 74%, ${0.45 + n.z * 0.35})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
