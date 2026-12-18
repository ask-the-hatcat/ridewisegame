// The confetti from the Figma Done screen (layer 55:325, 390 × 844), animated:
// every piece is shot from a bottom corner and reaches its Figma spot (and
// angle) at the same moment, then tumbles down with gravity, air drag and sway.

type Piece = [shape: 'rect' | 'circle', cx: number, cy: number, w: number, h: number, angle: number, color: Color]
type Color = 'lime' | 'pink' | 'yellow' | 'blue' | 'white'

/** Center, size and angle (degrees) of each piece in the 390 × 844 frame. */
const PIECES: Piece[] = [
  ['rect', 289.6, 99.0, 12, 5, 44, 'white'],
  ['rect', 365.4, 495.3, 5, 14, 83, 'lime'],
  ['rect', 153.9, 420.3, 8, 8, -74, 'pink'],
  ['circle', 296, 604, 8, 8, 0, 'blue'],
  ['rect', 118.0, 410.4, 12, 5, -46, 'lime'],
  ['rect', 86.3, 138.2, 5, 14, 33, 'white'],
  ['rect', 74.7, 797.9, 8, 8, 16, 'yellow'],
  ['circle', 61.5, 779.5, 9, 9, 0, 'yellow'],
  ['rect', 298.4, 409.8, 12, 5, -33, 'pink'],
  ['rect', 225.1, 593.7, 5, 14, 88, 'lime'],
  ['rect', 214.8, 577.1, 8, 8, -76, 'lime'],
  ['circle', 167.5, 794.5, 9, 9, 0, 'lime'],
  ['rect', 228.6, 513.0, 12, 5, -89, 'blue'],
  ['rect', 205.2, 595.4, 5, 14, 50, 'white'],
  ['rect', 127.5, 768.8, 8, 8, -57, 'white'],
  ['circle', 118, 82, 10, 10, 0, 'yellow'],
  ['rect', 260.9, 396.2, 12, 5, 18, 'yellow'],
  ['rect', 173.2, 550.0, 5, 14, -55, 'lime'],
  ['rect', 247.3, 761.6, 8, 8, -5, 'lime'],
  ['circle', 131.5, 412.5, 7, 7, 0, 'yellow'],
  ['rect', 266.8, 500.7, 12, 5, -77, 'lime'],
  ['rect', 63.3, 480.4, 5, 14, -83, 'lime'],
  ['rect', 181.1, 410.8, 8, 8, 76, 'blue'],
  ['circle', 277.5, 544.5, 9, 9, 0, 'pink'],
  ['rect', 309.0, 483.5, 12, 5, 0, 'lime'],
  ['rect', 372.1, 617.3, 5, 14, -52, 'yellow'],
  ['rect', 286.5, 332.5, 8, 8, -30, 'blue'],
  ['circle', 356.5, 411.5, 7, 7, 0, 'yellow'],
  ['rect', 377.7, 410.1, 12, 5, 6, 'yellow'],
  ['rect', 300.4, 616.0, 5, 14, -63, 'blue'],
  ['rect', 313.2, 623.6, 8, 8, 53, 'lime'],
  ['circle', 154, 103, 8, 8, 0, 'white'],
  ['rect', 188.5, 614.3, 12, 5, 54, 'blue'],
  ['rect', 342.5, 573.5, 5, 14, -42, 'pink'],
  ['rect', 313.9, 386.3, 8, 8, -74, 'blue'],
  ['circle', 138.5, 113.5, 9, 9, 0, 'blue'],
  ['rect', 267.5, 59.5, 12, 5, -27, 'pink'],
  ['rect', 371.5, 425.9, 5, 14, -18, 'lime'],
  ['rect', 189.4, 109.3, 8, 8, -62, 'blue'],
  ['circle', 13.5, 596.5, 9, 9, 0, 'blue'],
  ['rect', 178.5, 387.3, 12, 5, -69, 'blue'],
  ['rect', 45.0, 427.5, 5, 14, -51, 'lime'],
  ['rect', 207.8, 555.2, 8, 8, 3, 'yellow'],
  ['circle', 365.5, 594.5, 7, 7, 0, 'lime'],
  ['rect', 381.4, 628.1, 12, 5, -31, 'yellow'],
  ['rect', 221.2, 494.2, 5, 14, 34, 'pink'],
  ['rect', 123.6, 338.6, 8, 8, 39, 'lime'],
  ['circle', 166.5, 71.5, 9, 9, 0, 'lime'],
  ['rect', 18.5, 423.3, 12, 5, 81, 'yellow'],
  ['rect', 285.3, 580.1, 5, 14, 2, 'lime'],
  ['rect', 364.9, 417.7, 8, 8, 46, 'blue'],
  ['circle', 183, 805, 6, 6, 0, 'lime'],
  ['rect', 23.6, 561.5, 12, 5, -67, 'white'],
  ['rect', 271.8, 444.2, 5, 14, 6, 'lime'],
  ['rect', 373.4, 663.5, 8, 8, 8, 'lime'],
  ['circle', 348.5, 508.5, 9, 9, 0, 'lime'],
  ['rect', 69.0, 391.2, 12, 5, -85, 'lime'],
  ['rect', 194.2, 453.7, 5, 14, -57, 'lime'],
  ['rect', 96.5, 391.5, 8, 8, -30, 'yellow'],
  ['circle', 332, 407, 8, 8, 0, 'yellow'],
  ['rect', 182.0, 441.4, 12, 5, 76, 'yellow'],
  ['rect', 316.4, 503.7, 5, 14, -73, 'pink'],
  ['rect', 328.7, 410.9, 8, 8, -78, 'yellow'],
  ['circle', 353, 776, 8, 8, 0, 'pink'],
  ['rect', 130.1, 422.3, 12, 5, -2, 'white'],
  ['rect', 241.1, 600.6, 5, 14, 61, 'pink'],
  ['rect', 147.9, 419.7, 8, 8, -16, 'pink'],
  ['circle', 288, 117, 8, 8, 0, 'yellow'],
  ['rect', 225.5, 130.4, 12, 5, -19, 'lime'],
  ['rect', 227.3, 431.0, 5, 14, -38, 'white'],
  ['rect', 102.4, 489.4, 8, 8, 84, 'yellow'],
  ['circle', 116, 448, 8, 8, 0, 'white'],
  ['rect', 146.5, 554.4, 12, 5, -19, 'lime'],
  ['rect', 165.7, 411.5, 5, 14, -10, 'pink'],
  ['rect', 254.6, 69.2, 8, 8, -10, 'white'],
  ['circle', 78, 783, 8, 8, 0, 'pink'],
  ['rect', 348.5, 406.2, 12, 5, -21, 'blue'],
  ['rect', 10.1, 418.3, 5, 14, 11, 'blue'],
  ['rect', 229.4, 591.1, 8, 8, 20, 'pink'],
  ['circle', 129, 403, 8, 8, 0, 'lime'],
  ['rect', 379.9, 381.8, 12, 5, 3, 'lime'],
  ['rect', 71.4, 390.4, 5, 14, 24, 'white'],
  ['rect', 255.7, 101.1, 8, 8, -12, 'white'],
  ['circle', 307, 447, 8, 8, 0, 'lime'],
  ['rect', 37.1, 549.0, 12, 5, 28, 'lime'],
  ['rect', 296.5, 505.4, 5, 14, 16, 'lime'],
  ['rect', 128.0, 442.3, 8, 8, -73, 'yellow'],
  ['circle', 112, 396, 8, 8, 0, 'lime'],
  ['rect', 361.3, 790.5, 12, 5, 65, 'blue'],
  ['rect', 190.6, 471.4, 5, 14, 15, 'pink'],
  ['rect', 120.7, 820.0, 8, 8, 17, 'lime'],
  ['circle', 192, 520, 8, 8, 0, 'pink'],
  ['rect', 303.9, 801.4, 12, 5, 77, 'pink'],
  ['rect', 260.4, 448.3, 5, 14, -76, 'pink'],
  ['rect', 369.2, 544.6, 8, 8, 53, 'lime'],
  ['circle', 364, 460, 8, 8, 0, 'blue'],
]

/** The color tokens (index.css). Tailwind leaves unused tokens out of the CSS, so they are repeated here. */
const COLORS: Record<Color, string> = {
  lime: '#c7ff00',
  pink: '#ff2e94',
  yellow: '#ffd600',
  blue: '#00ccff',
  white: '#ffffff',
}

const FRAME_W = 390
const FRAME_H = 844
/** Seconds from launch until every piece is at its Figma spot. */
const RISE = 0.9
/** Fall after the peak: gravity px/s², air drag 1/s (terminal speed = G / DRAG). */
const G = 900
const DRAG = 3
/** Hard stop, seconds: pieces still on screen fade out before it. */
const END = 5
const FADE = 0.6

type Particle = {
  shape: Piece[0]
  w: number
  h: number
  color: string
  delay: number
  // launch → peak
  sx: number
  sy: number
  tx: number
  ty: number
  // tumble
  angle: number
  spin: number
  flip: number
  sway: number
  phase: number
  // fall state after the peak
  x: number
  y: number
  vx: number
  vy: number
}

const rand = (a: number, b: number) => a + Math.random() * (b - a)

/** Runs the confetti on `canvas` (sized to the viewport). Returns a stop function. */
export function runConfetti(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const token = (c: Color) => COLORS[c]

  let W = 0
  let H = 0
  const dpr = Math.min(window.devicePixelRatio || 1, 3)
  const resize = () => {
    W = canvas.clientWidth
    H = canvas.clientHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
  }
  resize()

  const sx = W / FRAME_W
  const sy = H / FRAME_H
  const parts: Particle[] = PIECES.map(([shape, cx, cy, w, h, angle, color]) => {
    const tx = cx * sx
    const ty = cy * sy
    const left = cx < FRAME_W / 2
    return {
      shape,
      w,
      h,
      color: token(color),
      delay: rand(0, 0.12),
      sx: left ? rand(-12, 8) : W + rand(-8, 12),
      sy: H + rand(4, 16),
      tx,
      ty,
      angle,
      spin: rand(180, 520) * (Math.random() < 0.5 ? -1 : 1),
      flip: rand(4, 9),
      sway: rand(20, 45),
      phase: rand(0, Math.PI * 2),
      x: tx,
      y: ty,
      vx: 0,
      vy: 0,
    }
  })

  let raf = 0
  let start = 0
  let last = 0
  const frame = (now: number) => {
    if (!start) start = last = now
    const t = (now - start) / 1000
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    ctx.globalAlpha = t > END - FADE ? Math.max(0, (END - t) / FADE) : 1

    let alive = false
    for (const p of parts) {
      const lt = t - p.delay // time since this piece's launch
      if (lt < 0) {
        alive = true
        continue
      }
      let x: number
      let y: number
      if (lt <= RISE) {
        // Ballistic rise that peaks exactly at the Figma spot when lt = RISE.
        const g = (2 * (p.sy - p.ty)) / (RISE * RISE)
        const vy0 = g * RISE
        x = p.sx + ((p.tx - p.sx) / RISE) * lt
        y = p.sy - vy0 * lt + (g * lt * lt) / 2
        p.vx = ((p.tx - p.sx) / RISE) * 0.08
      } else {
        const k = Math.exp(-DRAG * dt)
        p.vy = p.vy * k + (G / DRAG) * (1 - k)
        p.vx *= k
        p.x += (p.vx + Math.sin(lt * 3 + p.phase) * p.sway) * dt
        p.y += p.vy * dt
        x = p.x
        y = p.y
      }
      if (y < H + 20) alive = true
      else continue

      const since = lt - RISE // 0 at the peak, so the Figma angle shows there
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(((p.angle + p.spin * since) * Math.PI) / 180)
      ctx.fillStyle = p.color
      ctx.beginPath()
      if (p.shape === 'circle') {
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2)
      } else {
        ctx.scale(1, Math.cos(p.flip * since)) // tumbling, like a flat piece of paper
        ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 1)
      }
      ctx.fill()
      ctx.restore()
    }

    if (alive && t < END) raf = requestAnimationFrame(frame)
    else ctx.clearRect(0, 0, W, H)
  }
  raf = requestAnimationFrame(frame)
  window.addEventListener('resize', resize)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
  }
}
