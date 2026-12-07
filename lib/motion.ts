import type { Transition, Variants } from "framer-motion";

// One easing curve for the whole site: quick start, soft landing.
export const ease = [0.22, 1, 0.36, 1] as const;

export const baseTransition: Transition = { duration: 0.8, ease };

// Fade up from below. Used for most reveal animations.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

// Plain fade, for things that should not move.
export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: baseTransition },
};

// Parent that reveals its children one after another.
export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});
