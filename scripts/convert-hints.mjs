// Converts 16 hint images into public/hints/01.webp … 16.webp.
// Usage: npm run hints -- <folder with the images>
// The folder must hold 16 images whose names start with 01 … 16
// (e.g. "01 – hint.png", "01.jpg"). Brand names never go into file names.
import { readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const dir = process.argv[2]
if (!dir) {
  console.error('Usage: npm run hints -- <folder>')
  process.exit(1)
}
const files = readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith('._'))
const out = resolve('public/hints')

for (let n = 1; n <= 16; n++) {
  const nn = String(n).padStart(2, '0')
  const file = files.find((f) => f.startsWith(nn))
  if (!file) {
    console.error(`Missing image ${nn}`)
    process.exit(1)
  }
  const info = await sharp(join(dir, file))
    .rotate()
    .resize({ width: 1050, withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(join(out, `${nn}.webp`))
  console.log(`${nn}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`)
}
