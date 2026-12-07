"use client";

import { motion, MotionConfig } from "framer-motion";
import { ease } from "@/lib/motion";

// Runs on every visit to a project page: a dark curtain lifts away while
// the page underneath rises into place.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
        style={{ originY: 0 }}
      >
        <motion.span
          className="curtain-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease }}
        />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.25 }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
