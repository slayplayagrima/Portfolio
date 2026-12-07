import { useEffect, type RefObject } from "react";

export type FrameFn = (dt: number, t: number) => void;

// Calls the function from `getFrame` every animation frame, but only while
// the element is on screen and the tab is visible, so hidden canvases cost
// nothing. `dt` is capped so a long pause never causes a jump.
export function useFrameLoop(ref: RefObject<Element | null>, getFrame: () => FrameFn | null) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let t = 0;
    let last = 0;
    let onScreen = true;

    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      getFrame()?.(dt, t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(el);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref, getFrame]);
}
