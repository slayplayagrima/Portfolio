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
  variant: number;
  alpha: number;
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
    variant: Math.floor(Math.random() * VARIANTS),
    alpha: 0,
  };
}

// ---------- Petal textures ----------
// Each petal is painted once into a small offscreen sprite in the same
// stippled style as the flower: thousands of tiny dots, a yellow-green
// throat, crimson body fading to pink, dark speckles and a fuzzy pale rim
// of fine hairs. Falling petals then just draw those sprites, which is cheap.

const VARIANTS = 6;
const SPRITE_W = 72; // sprite size in px before scaling (petal is 3:1)
const SPRITE_L = 160;
const PAD = 10; // room for the edge hairs

type Sprites = { front: HTMLCanvasElement[]; back: HTMLCanvasElement[] };
let sprites: Sprites | null = null;

const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x + (b[i] - x) * t);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Half-width of the petal at v (0 = base, 1 = tip), as a share of SPRITE_W/2.
const halfWidth = (v: number) => {
  // Narrow at the base, widest about a third of the way up, long pointed tip.
  const k = v < 0.35 ? Math.sin((v / 0.35) * (Math.PI / 2)) ** 1.3 : Math.cos(((v - 0.35) / 0.65) * (Math.PI / 2)) ** 0.85;
  return Math.max(0.04, k);
};

function paintPetal(back: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  const S = 2; // paint at 2x for crisp dots on retina screens
  c.width = (SPRITE_W + PAD * 2) * S;
  c.height = (SPRITE_L + PAD * 2) * S;
  const g = c.getContext("2d")!;
  g.scale(S, S);
  g.translate(PAD + SPRITE_W / 2, PAD);

  const hw = SPRITE_W / 2;
  const deep = back ? [176, 70, 104] : rnd(0, 1) < 0.5 ? [205, 16, 66] : [226, 38, 98];
  const tip = back ? [214, 150, 170] : [238, 78, 126];
  const throat = back ? [170, 172, 96] : [214, 200, 64];
  const rim = [255, 226, 236];

  // Soft base wash so the petal reads as solid when small.
  const outline = new Path2D();
  outline.moveTo(0, 0);
  for (let i = 0; i <= 40; i++) outline.lineTo(halfWidth(i / 40) * hw, (i / 40) * SPRITE_L);
  for (let i = 40; i >= 0; i--) outline.lineTo(-halfWidth(i / 40) * hw, (i / 40) * SPRITE_L);
  outline.closePath();
  const wash = g.createLinearGradient(0, 0, 0, SPRITE_L);
  wash.addColorStop(0, `rgba(${throat.join(",")}, 0.8)`);
  wash.addColorStop(0.2, `rgba(${deep.join(",")}, 0.8)`);
  wash.addColorStop(1, `rgba(${tip.join(",")}, 0.7)`);
  g.fillStyle = wash;
  g.fill(outline);

  // Body: dense stippled dots, coloured by where they sit on the petal.
  const dots = 6000;
  for (let i = 0; i < dots; i++) {
    const v = Math.random();
    const u = (Math.random() * 2 - 1) * 0.98; // -1..1 across the width
    const x = u * halfWidth(v) * hw;
    const y = v * SPRITE_L;
    const edge = Math.abs(u);
    let col = v < 0.18 ? mix(throat, deep, v / 0.18) : mix(deep, tip, clamp01((v - 0.18) / 0.82) ** 1.6);
    col = mix(col, rim, clamp01((edge - 0.7) / 0.3) ** 1.5 * 0.9);
    // Light down the centre vein.
    if (!back && edge < 0.1 && v < 0.6) col = mix(col, throat, 0.6 * (1 - v / 0.6));
    // Small random shade shifts give the grainy, hand-stippled look.
    const shade = 0.8 + Math.random() * 0.4;
    const a = 0.6 + Math.random() * 0.4;
    const r = 0.8 + Math.random() * 1.1;
    g.fillStyle = `rgba(${Math.min(255, col[0] * shade) | 0}, ${Math.min(255, col[1] * shade) | 0}, ${Math.min(255, col[2] * shade) | 0}, ${a})`;
    g.fillRect(x - r / 2, y - r / 2, r, r);
  }

  // Dark maroon speckles: little clusters of dots, mostly mid-petal.
  const clusters = back ? 6 : 34;
  for (let i = 0; i < clusters; i++) {
    const v = rnd(0.1, 0.72);
    const u = rnd(-0.75, 0.75);
    const cx = u * halfWidth(v) * hw;
    const cy = v * SPRITE_L;
    const spread = rnd(0.8, back ? 1.6 : 2.6);
    for (let j = 0; j < 9; j++) {
      const r = rnd(0.6, 1.4);
      g.fillStyle = back ? "rgba(120, 40, 70, 0.4)" : `rgba(${rnd(70, 120) | 0}, 4, 28, ${rnd(0.75, 1)})`;
      g.fillRect(cx + rnd(-spread, spread), cy + rnd(-spread, spread) * 1.4, r, r);
    }
  }

  // Fine pale hairs fringing the edge, pointing outward.
  g.lineWidth = 0.5;
  for (let i = 0; i < 140; i++) {
    const v = rnd(0.08, 0.97);
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = side * halfWidth(v) * hw;
    const y = v * SPRITE_L;
    const len = rnd(2, 8);
    const ang = side * rnd(0.2, 1.1);
    g.strokeStyle = `rgba(255, 232, 240, ${rnd(0.25, 0.6)})`;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.sin(ang) * len, y + Math.cos(ang) * len * 0.4 - len * 0.2);
    g.stroke();
  }
  return c;
}

function getSprites(): Sprites {
  if (!sprites) {
    sprites = {
      front: Array.from({ length: VARIANTS }, () => paintPetal(false)),
      back: Array.from({ length: VARIANTS }, () => paintPetal(true)),
    };
  }
  return sprites;
}

// Draws one petal sprite, turning in 3D (flip) as it falls.
function drawPetal(ctx: CanvasRenderingContext2D, p: Petal, s: Sprites) {
  const L = p.size * 2.6;
  const k = L / SPRITE_L;
  const facing = Math.cos(p.flip); // the back shows when negative
  const img = (facing > 0 ? s.front : s.back)[p.variant];

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, Math.max(0.08, Math.abs(facing)));
  ctx.drawImage(img, -(SPRITE_W / 2 + PAD) * k, -PAD * k, (SPRITE_W + PAD * 2) * k, (SPRITE_L + PAD * 2) * k);
  ctx.restore();
}

export function createPetalFall(canvas: HTMLCanvasElement, sources: PetalSources, max = 24) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const sheet = getSprites();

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
      if (p.y > end + p.size * 2.6 || fadeOut === 0) {
        petals.splice(i, 1);
        continue;
      }
      ctx!.globalAlpha = p.alpha * fadeOut;
      drawPetal(ctx!, p, sheet);
    }
    ctx!.globalAlpha = 1;
  }

  return { resize, step };
}
