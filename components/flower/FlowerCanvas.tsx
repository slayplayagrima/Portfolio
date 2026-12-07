"use client";

import { useCallback, useEffect, useRef } from "react";
import { buildFlower } from "@/lib/flower/geometry";
import { createFlowerRenderer } from "@/lib/flower/renderer";
import { useFrameLoop, type FrameFn } from "@/lib/useFrameLoop";

// How fast the flower sways and breathes (1 = original pace).
const SPEED = 1.6;

// Draws the animated flower into a canvas that fills its parent.
export default function FlowerCanvas({
  className = "",
  still = false,
}: {
  className?: string;
  // Draw a single frame and stop (for reduced-motion users).
  still?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<FrameFn | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = buildFlower();
    const make = () => {
      try {
        return createFlowerRenderer(canvas, scene);
      } catch {
        // No WebGL (old device or blocked): leave the canvas empty.
        return null;
      }
    };
    let renderer = make();
    if (!renderer) return;

    // If the GPU drops the context (sleep, driver reset, too many tabs),
    // wait for the browser to restore it and rebuild the flower.
    const onLost = (e: Event) => {
      e.preventDefault();
      renderer = null;
    };
    const onRestored = () => {
      renderer = make();
      resize();
      if (still) renderer?.draw(0, 0, 0);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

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
      renderer?.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (still) {
      // One frame after layout settles; no loop and no cursor tilt.
      const id = requestAnimationFrame(() => renderer?.draw(0, 0, 0));
      return () => {
        cancelAnimationFrame(id);
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
        renderer?.destroy();
      };
    }

    frameRef.current = (dt, t) => {
      const k = 1 - Math.exp(-dt * 5);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      renderer?.draw(t * SPEED, mouse.x, mouse.y);
    };

    return () => {
      frameRef.current = null;
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      renderer?.destroy();
    };
  }, [still]);

  useFrameLoop(canvasRef, useCallback(() => frameRef.current, []));

  return <canvas ref={canvasRef} className={`flower-canvas ${className}`.trim()} aria-hidden="true" />;
}
