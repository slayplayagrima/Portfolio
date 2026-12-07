"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import { site, socials } from "@/content/site";
import { ease } from "@/lib/motion";
import Button from "@/components/ui/Button";
import FlowerStage from "@/components/flower/FlowerStage";

// Letters drift up out of a soft blur, one after another.
const letter: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease } },
};

// Supporting lines fade up gently once the name has settled.
const line: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.span
      aria-hidden="true"
      style={{ display: "inline-block" }}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {text.split("").map((ch, i) => (
        <motion.span key={i} variants={letter} style={{ display: "inline-block" }}>
          {ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

// Intro: name, role and tagline on the left, the flower on the right.
export default function Hero() {
  const { first, last } = site.name;
  return (
    <MotionConfig reducedMotion="user">
      <section className="hero" aria-labelledby="hero-name">
        <FlowerStage />
        <div className="container hero-inner">
          <div className="hero-copy">
            <motion.p
              className="hero-label t-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span
                className="hero-rule"
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease }}
                style={{ originX: 0 }}
              />
              {site.label}
            </motion.p>

            <h1 id="hero-name" className="t-display hero-name" aria-label={`${first} ${last}`}>
              <span className="hero-first">
                <Letters text={first} delay={0.4} />
              </span>
              <span className="hero-last t-italic">
                <Letters text={last} delay={0.75} />
              </span>
            </h1>

            <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 1.3 }}>
              <motion.p variants={line} className="hero-role">
                {site.role}
              </motion.p>
              <motion.p variants={line} className="hero-tagline t-body">
                {site.tagline}
              </motion.p>

              <motion.div variants={line} className="hero-actions">
                <Button href="#work">View my work</Button>
                <Button href={`mailto:${site.email}`} variant="ghost" arrow={false} external>
                  Get in touch
                </Button>
              </motion.div>

              <motion.ul variants={line} className="hero-socials" aria-label="Elsewhere">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="hero-social">
                      {s.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>

        <motion.a
          href="#work"
          className="hero-scroll t-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll
        </motion.a>
      </section>
    </MotionConfig>
  );
}
