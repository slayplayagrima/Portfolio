"use client";

import { motion } from "framer-motion";
import { navLinks, site } from "@/content/site";
import { fadeUp, stagger } from "@/lib/motion";
import AvailablePill from "@/components/ui/AvailablePill";
import Button from "@/components/ui/Button";

export default function Nav() {
  return (
    <header className="nav-wrap">
      <motion.nav
        className="container nav"
        aria-label="Main"
        variants={stagger(0.06)}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp}>
          <AvailablePill />
        </motion.div>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <motion.li key={link.href} variants={fadeUp}>
              <a href={link.href} className="nav-link">
                {link.label}
                {link.count && <span className="nav-count">[{link.count}]</span>}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.div variants={fadeUp}>
          <Button href={`mailto:${site.email}`} external>
            Let&apos;s Talk
          </Button>
        </motion.div>
      </motion.nav>
    </header>
  );
}
