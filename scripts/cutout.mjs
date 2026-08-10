/**
 * Studio-backdrop remover.
 *
 * The two portraits were shot against a smooth grey seamless. We grow a
 * region from the image border: a pixel joins the background when it is
 * close to an already-accepted neighbour (which follows the gradient) and
 * stays inside a neutral / mid-luminance envelope (which keeps skin, hair,
 * the pink suit and the black chair out of it). The resulting mask is then
 * eroded a touch and blurred so the edge feathers instead of jagging.
 *
 *   node scripts/cutout.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'

const ROOT = path.resolve(import.meta.dirname, '..')

const JOBS = [
  { in: 'public/images/portrait-pink.png', out: 'public/images/portrait-pink-cut.png' },
  { in: 'public/images/portrait-black.png', out: 'public/images/portrait-black-cut.png' },
]

/* tuning */
const LOCAL_DELTA = 15 // max distance to the neighbouring background pixel
const MAX_CHROMA = 30 // the seamless is neutral grey
const SEED_SPREAD = 78 // how far from the sampled border tone we may drift
const ERODE = 1 // px shaved off the subject side of the edge
const FEATHER = 2 // px of alpha blur

const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b
const chroma = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b)

function cutout(png) {
  const { width: w, height: h, data } = png
  const at = (x, y) => (y * w + x) << 2

  /* sample the border to learn the backdrop tone */
  let sum = 0
  let n = 0
  for (let x = 0; x < w; x += 4) {
    for (const y of [0, h - 1]) {
      const i = at(x, y)
      sum += lum(data[i], data[i + 1], data[i + 2])
      n++
    }
  }
  for (let y = 0; y < h; y += 4) {
    for (const x of [0, w - 1]) {
      const i = at(x, y)
      sum += lum(data[i], data[i + 1], data[i + 2])
      n++
    }
  }
  const seedLum = sum / n

  const bg = new Uint8Array(w * h) // 1 = background
  const queue = new Int32Array(w * h)
  let head = 0
  let tail = 0

  const plausible = (i) => {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    if (chroma(r, g, b) > MAX_CHROMA) return false
    return Math.abs(lum(r, g, b) - seedLum) < SEED_SPREAD
  }

  const push = (x, y) => {
    const p = y * w + x
    if (bg[p]) return
    if (!plausible(at(x, y))) return
    bg[p] = 1
    queue[tail++] = p
  }

  for (let x = 0; x < w; x++) {
    push(x, 0)
    push(x, h - 1)
  }
  for (let y = 0; y < h; y++) {
    push(0, y)
    push(w - 1, y)
  }

  /* region growing — compare against the neighbour we came from,
     so the slow backdrop gradient is followed instead of fought */
  while (head < tail) {
    const p = queue[head++]
    const px = p % w
    const py = (p / w) | 0
    const i = p << 2
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const nx = px + dx
      const ny = py + dy
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue
      const np = ny * w + nx
      if (bg[np]) continue
      const j = np << 2
      const d =
        Math.abs(data[j] - r) + Math.abs(data[j + 1] - g) + Math.abs(data[j + 2] - b)
      if (d > LOCAL_DELTA * 3) continue
      if (!plausible(j)) continue
      bg[np] = 1
      queue[tail++] = np
    }
  }

  /* alpha = 255 on the subject, 0 on the backdrop */
  const alpha = new Float32Array(w * h)
  for (let p = 0; p < w * h; p++) alpha[p] = bg[p] ? 0 : 255

  /* erode the subject slightly so no grey halo survives */
  for (let e = 0; e < ERODE; e++) {
    const copy = Float32Array.from(alpha)
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x
        if (copy[p] === 0) continue
        if (
          copy[p - 1] === 0 ||
          copy[p + 1] === 0 ||
          copy[p - w] === 0 ||
          copy[p + w] === 0
        )
          alpha[p] = 0
      }
    }
  }

  /* box-blur the alpha for a feathered edge */
  const blur = (src, radius) => {
    const tmp = new Float32Array(w * h)
    const out = new Float32Array(w * h)
    for (let y = 0; y < h; y++) {
      let acc = 0
      for (let x = -radius; x <= radius; x++)
        acc += src[y * w + Math.min(w - 1, Math.max(0, x))]
      for (let x = 0; x < w; x++) {
        tmp[y * w + x] = acc / (radius * 2 + 1)
        const add = src[y * w + Math.min(w - 1, x + radius + 1)]
        const sub = src[y * w + Math.max(0, x - radius)]
        acc += add - sub
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0
      for (let y = -radius; y <= radius; y++)
        acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]
      for (let y = 0; y < h; y++) {
        out[y * w + x] = acc / (radius * 2 + 1)
        const add = tmp[Math.min(h - 1, y + radius + 1) * w + x]
        const sub = tmp[Math.max(0, y - radius) * w + x]
        acc += add - sub
      }
    }
    return out
  }

  const soft = blur(alpha, FEATHER)

  let kept = 0
  for (let p = 0; p < w * h; p++) {
    const a = Math.round(Math.min(255, Math.max(0, soft[p])))
    data[(p << 2) + 3] = a
    if (a > 8) kept++
  }
  return kept / (w * h)
}

/* crop fully transparent margins so the asset is tight */
function trim(png) {
  const { width: w, height: h, data } = png
  let top = h
  let left = w
  let right = 0
  let bottom = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[((y * w + x) << 2) + 3] > 8) {
        if (y < top) top = y
        if (y > bottom) bottom = y
        if (x < left) left = x
        if (x > right) right = x
      }
    }
  }
  const nw = right - left + 1
  const nh = bottom - top + 1
  if (nw <= 0 || nh <= 0 || (nw === w && nh === h)) return png
  const out = new PNG({ width: nw, height: nh })
  PNG.bitblt(png, out, left, top, nw, nh, 0, 0)
  return out
}

for (const job of JOBS) {
  const src = path.join(ROOT, job.in)
  const png = PNG.sync.read(fs.readFileSync(src))
  const ratio = cutout(png)
  const cropped = trim(png)
  fs.writeFileSync(
    path.join(ROOT, job.out),
    PNG.sync.write(cropped, { colorType: 6 })
  )
  console.log(
    `${job.out}  ${cropped.width}x${cropped.height}  subject ${(ratio * 100).toFixed(1)}%`
  )
}
