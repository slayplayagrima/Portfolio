// Falling lily petals drawn on a 2D canvas that covers the screen.
// Petals start at the flower, drift down, sway and flip in 3D. When the
// flower is scrolled away they keep coming in from the top of the screen,
// all the way down the page until the footer.

type Petal = {
  x: number;
  y: number;
  vy: number;
  size: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  spin: number;
  angle: number;
  flip: number;
  flipSpeed: number;
  hue: number;
  alpha: number;
  spots: { u: number; v: number; r: number }[];
};

type Rect = { left: number; top: number; width: number; height: number };

export type PetalSources = {
  // Where the flower is on screen right now, or null when it is not.
  getSource: () => Rect | null;
  // Screen y where petals must stop (top of the footer), or Infinity.
  getStopY: () => number;
};

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function makePetal(x: number, y: number, scale: number): Petal {
  return {
    x,
    y,
    vy: rnd(45, 85),
    size: rnd(10, 20) * scale,
    sway: rnd(20, 50),
    swaySpeed: rnd(0.9, 1.7),
    phase: rnd(0, Math.PI * 2),
    spin: rnd(-0.9, 0.9),
    angle: rnd(0, Math.PI * 2),
    flip: rnd(0, Math.PI * 2),
    flipSpeed: rnd(1.6, 3.4),
    hue: Math.random(),
    alpha: 0,
    spots: Array.from({ length: 5 }, () => ({ u: rnd(0.2, 0.7), v: rnd(-0.5, 0.5), r: rnd(0.04, 0.08) })),
  };
}

// One lily petal: a long, pointed teardrop with a pale edge and dark speckles.
function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  const L = p.size * 2.4;
  const W = p.size * 0.55;
  const facing = Math.cos(p.flip); // the back shows when negative

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, Math.max(0.08, Math.abs(facing)));

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(W, L * 0.2, W * 0.9, L * 0.7, 0, L);
  ctx.bezierCurveTo(-W * 0.9, L * 0.7, -W, L * 0.2, 0, 0);

  const g = ctx.createLinearGradient(0, 0, 0, L);
  if (facing > 0) {
    const mid = p.hue < 0.5 ? "214, 18, 70" : "242, 84, 132";
    g.addColorStop(0, "rgba(230, 210, 60, 0.95)");
    g.addColorStop(0.25, `rgba(${mid}, 0.95)`);
    g.addColorStop(1, "rgba(255, 220, 232, 0.95)");
  } else {
    g.addColorStop(0, "rgba(170, 180, 90, 0.9)");
    g.addColorStop(1, "rgba(204, 108, 140, 0.9)");
  }
  ctx.fillStyle = g;
  ctx.fill();

  if (facing > 0) {
    ctx.fillStyle = "rgba(117, 3, 36, 0.85)";
    for (const s of p.spots) {
      ctx.beginPath();
      ctx.arc(s.v * W, s.u * L, s.r * L * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function createPetalFall(canvas: HTMLCanvasElement, sources: PetalSources, max = 24) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let w = 1;
  let h = 1;
  let scale = 1;
  let spawnTimer = 0;
  const petals: Petal[] = [];

  function resize(width: number, height: number, dpr: number) {
    w = width;
    h = height;
    scale = Math.min(1.3, Math.max(0.7, w / 1200));
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // A new petal from the flower if it is on screen, otherwise from just
  // above the top edge, so the fall carries on down the page.
  function spawn(stopY: number) {
    if (stopY < h * 0.25) return; // footer has taken over the screen
    const src = sources.getSource();
    if (src && src.top + src.height * 0.6 > 0) {
      const x = src.left + src.width * rnd(0.15, 0.85);
      const y = Math.max(-20, src.top + src.height * rnd(0.1, 0.55));
      petals.push(makePetal(x, y, scale));
    } else {
      petals.push(makePetal(w * rnd(0.05, 0.95), rnd(-60, -20), scale));
    }
  }

  function step(dt: number, t: number) {
    const stopY = Math.min(h, sources.getStopY());

    spawnTimer -= dt;
    if (spawnTimer <= 0 && petals.length < max) {
      spawn(stopY);
      spawnTimer = rnd(0.25, 0.6);
    }

    ctx!.clearRect(0, 0, w, h);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.y += p.vy * dt;
      p.x += Math.sin(t * p.swaySpeed + p.phase) * p.sway * dt;
      p.angle += p.spin * dt;
      p.flip += p.flipSpeed * dt;

      // Fade in at the start, fade out before the footer or the screen bottom.
      const end = Math.min(stopY, h);
      const fadeOut = Math.max(0, Math.min(1, (end - p.y) / 80));
      p.alpha = Math.min(1, p.alpha + dt * 2.5) * (fadeOut > 0 ? 1 : 0);
      if (p.y > end + p.size * 2.4 || fadeOut === 0) {
        petals.splice(i, 1);
        continue;
      }
      ctx!.globalAlpha = p.alpha * fadeOut;
      drawPetal(ctx!, p);
    }
    ctx!.globalAlpha = 1;
  }

  return { resize, step };
}
