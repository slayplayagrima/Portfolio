"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

// Fades and rises its children in each time they scroll into view, and
// fades them back out as they leave, in either direction.
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
