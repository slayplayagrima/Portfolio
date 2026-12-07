import { site } from "@/content/site";
import FlowerStage from "@/components/flower/FlowerStage";

// Intro: name, role and tagline on the left, the flower on the right.
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <FlowerStage />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-label t-label">
            <span className="hero-rule" aria-hidden="true" />
            {site.label}
          </p>

          <h1 id="hero-name" className="t-display hero-name">
            <span className="hero-first">{site.name.first}</span>
            <span className="hero-last t-italic">{site.name.last}</span>
          </h1>

          <p className="hero-role">{site.role}</p>
          <p className="hero-tagline t-body">{site.tagline}</p>
        </div>
      </div>
    </section>
  );
}
