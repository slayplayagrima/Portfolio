"use client";

import FlowerCanvas from "@/components/flower/FlowerCanvas";
import FallingPetals from "@/components/flower/FallingPetals";

// The flower in the hero, plus the page-wide layer of falling petals.
// Petals start at this flower and stop at the element marked [data-petal-stop].
export default function FlowerStage() {
  return (
    <div className="flower-stage">
      <div className="flower-stage-flower" data-petal-source>
        <FlowerCanvas />
      </div>
      <FallingPetals />
    </div>
  );
}
