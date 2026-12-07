"use client";

import { useEffect, useRef } from "react";
import { createPetalFall } from "@/lib/flower/petals";

// A full-screen layer of petals. They start at the element marked
// [data-petal-source] and stop at the element marked [data-petal-stop]
// (the footer). It never catches clicks.
export default function FallingPetals({ max = 24 }: { max?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const fall = createPetalFall(canvas, {
      getSource: () => {
        const el = document.querySelector("[data-petal-source]");
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight ? r : null;
      },
      getStopY: () => {
        const el = document.querySelector("[data-petal-stop]");
        return el ? el.getBoundingClientRect().top : Infinity;
      },
    }, max);
    if (!fall) return;

    const resize = () => fall.resize(window.innerWidth, window.innerHeight, Math.min(window.devicePixelRatio || 1, 2));
    window.addEventListener("resize", resize);
    resize();

    let raf = 0;
    let t = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      fall.step(dt, t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [max]);

  return <canvas ref={canvasRef} className="petals-canvas" aria-hidden="true" />;
}
