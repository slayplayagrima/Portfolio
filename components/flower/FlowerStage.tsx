"use client";

import FlowerCanvas from "@/components/flower/FlowerCanvas";
import FallingPetals from "@/components/flower/FallingPetals";
import { useReducedMotion } from "@/lib/useReducedMotion";

// The flower in the hero, plus the page-wide layer of falling petals.
// Petals start at this flower and stop at the element marked [data-petal-stop].
export default function FlowerStage() {
  const reduced = useReducedMotion();
  return (
    <div className="flower-stage">
      <div className="flower-stage-flower" data-petal-source>
        {/* A new canvas when the setting changes, since a WebGL canvas cannot be reused after cleanup. */}
        <FlowerCanvas key={reduced ? "still" : "live"} still={reduced} />
      </div>
      {!reduced && <FallingPetals />}
    </div>
  );
}
