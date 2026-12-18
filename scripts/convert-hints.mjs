// Converts 16 hint images into public/hints/01.webp … 16.webp and writes
// src/hints.json with how each one is shown in the photo slot.
// Usage: npm run hints -- <folder with the images>
// The folder must hold 16 images whose names start with 01 … 16
// (e.g. "01 – hint.png", "01.jpg"). Brand names never go into file names.
//
// How a hint is shown is decided from its edges:
//  - transparent edges → fitted whole on the slot's own gray background
//  - edges of one solid color → fitted whole, the slot filled with that color,
//    so the background seems to run to every edge whatever the phone size
//  - anything else (a photo) → fills the slot and is cropped to fit
import { readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const dir = process.argv[2]
if (!dir) {
  console.error('Usage: npm run hints -- <folder>')
  process.exit(1)
}
const files = readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('._'))
const out = resolve('public/hints')

/** Looks at a 6 px frame around the image: is it transparent, one color, or busy? */
async function edgeStyle(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const B = 6
  const px = []
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x >= B && x < w - B && y >= B && y < h - B) continue
      const i = (y * w + x) * 4
      px.push([data[i], data[i + 1], data[i + 2], data[i + 3]])
    }
  }
  const transparent = px.filter((p) => p[3] < 16).length / px.length
  if (transparent > 0.9) return { fit: 'contain' }
  const solid = px.filter((p) => p[3] >= 16)
  const mean = [0, 1, 2].map((c) => solid.reduce((s, p) => s + p[c], 0) / solid.length)
  const spread = Math.sqrt(
    solid.reduce((s, p) => s + [0, 1, 2].reduce((t, c) => t + (p[c] - mean[c]) ** 2, 0), 0) /
      (solid.length * 3),
  )
  if (transparent < 0.05 && spread < 8) {
    const hex = '#' + mean.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
    return { fit: 'contain', background: hex }
  }
  return { fit: 'cover' }
}

const manifest = []
for (let n = 1; n <= 16; n++) {
  const nn = String(n).padStart(2, '0')
  const file = files.find((f) => f.startsWith(nn))
  if (!file) {
    console.error(`Missing image ${nn}`)
    process.exit(1)
  }
  const src = join(dir, file)
  const style = await edgeStyle(src)
  const info = await sharp(src)
    .rotate()
    .resize({ width: 1050, height: 1050, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(join(out, `${nn}.webp`))
  manifest.push(style)
  console.log(
    `${nn}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB  ${style.fit}${style.background ? ' ' + style.background : ''}`,
  )
}
writeFileSync(resolve('src/hints.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log('Wrote src/hints.json')
