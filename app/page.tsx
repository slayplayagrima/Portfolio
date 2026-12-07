import Nav from "@/components/Nav";
import FlowerStage from "@/components/flower/FlowerStage";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* The hero text (name, role, links) is added beside the flower in the next step. */}
        <section className="hero" aria-label="Intro">
          <FlowerStage />
        </section>
      </main>
    </>
  );
}
