// Converts hint images into public/hints/. How each hint is laid out (background
// color, where the picture sits, text on top) lives in src/hints.ts, copied from
// the Figma frame "Hint images — to approve".
// Usage: npm run hints -- <folder>
// File names start with the hint number, 01 … 16 (e.g. "05.png", "12-mark.svg").
// Brand names never go into file names.
//  - PNG / JPEG / WebP → WebP, at most 1400 px on the long side
//  - SVG → copied as is
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, parse, resolve } from 'node:path'
import sharp from 'sharp'

const dir = process.argv[2]
if (!dir) {
  console.error('Usage: npm run hints -- <folder>')
  process.exit(1)
}
const out = resolve('public/hints')
mkdirSync(out, { recursive: true })

const files = readdirSync(dir).filter((f) => /^(0[1-9]|1[0-6])/.test(f) && !f.startsWith('._'))
for (const file of files.sort()) {
  const { name, ext } = parse(file)
  const input = join(dir, file)
  if (/\.svg$/i.test(ext)) {
    copyFileSync(input, join(out, `${name}.svg`))
    console.log(`${name}.svg  copied`)
  } else if (/\.(png|jpe?g|webp)$/i.test(ext)) {
    const info = await sharp(input)
      .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, alphaQuality: 90 })
      .toFile(join(out, `${name}.webp`))
    console.log(`${name}.webp ${info.width}×${info.height} ${Math.round(info.size / 1024)} KB`)
  }
}
