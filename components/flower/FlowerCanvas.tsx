"use client";

import { useEffect, useRef } from "react";
import { buildFlower } from "@/lib/flower/geometry";
import { createFlowerRenderer } from "@/lib/flower/renderer";

// How fast the flower sways and breathes (1 = original pace).
const SPEED = 1.6;

// Draws the animated flower into a canvas that fills its parent.
export default function FlowerCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: ReturnType<typeof createFlowerRenderer> = null;
    try {
      renderer = createFlowerRenderer(canvas, buildFlower());
    } catch {
      // No WebGL (old device or blocked): leave the canvas empty.
    }
    if (!renderer) return;
    const r = renderer;

    // Pointer position in -1..1. The flower eases toward it at the same
    // rate on every screen, whatever its refresh rate.
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      r.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let raf = 0;
    let t = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt * SPEED;
      const k = 1 - Math.exp(-dt * 5);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      r.draw(t, mouse.x, mouse.y);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      r.destroy();
    };
  }, []);

  return <canvas ref={canvasRef} className={`flower-canvas ${className}`.trim()} aria-hidden="true" />;
}
