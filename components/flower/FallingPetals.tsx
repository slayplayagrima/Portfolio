"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPetalFall } from "@/lib/flower/petals";
import { useFrameLoop, type FrameFn } from "@/lib/useFrameLoop";

// A full-screen layer of petals. They start at the element marked
// [data-petal-source] and stop at the element marked [data-petal-stop]
// (the footer). It never catches clicks.
export default function FallingPetals({ max = 24 }: { max?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<FrameFn | null>(null);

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

    frameRef.current = (dt, t) => fall.step(dt, t);

    return () => {
      frameRef.current = null;
      window.removeEventListener("resize", resize);
    };
  }, [max]);

  useFrameLoop(canvasRef, useCallback(() => frameRef.current, []));

  return <canvas ref={canvasRef} className="petals-canvas" aria-hidden="true" />;
}
