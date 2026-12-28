/**
 * Turns the originals in /photos into fast-loading files in /public/images and
 * records their dimensions. Run with: npm run images
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'photos'
const OUTPUT = 'public/images'
const WIDTHS = [480, 800, 1200, 1600, 2200]
const SHARE_IMAGE = 'room-4-dressed'

await mkdir(OUTPUT, { recursive: true })
const files = (await readdir(SOURCE)).filter((file) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(file)).sort()
const sizes = {}

for (const file of files) {
  const { name } = path.parse(file)
  const original = sharp(path.join(SOURCE, file)).rotate()
  const { autoOrient } = await original.metadata()
  const widths = [...new Set(WIDTHS.map((width) => Math.min(width, autoOrient.width)))]

  await Promise.all(
    widths.map((width) =>
      original.clone().resize({ width }).webp({ quality: 80 }).toFile(path.join(OUTPUT, `${name}-${width}.webp`)),
    ),
  )
  sizes[name] = { width: autoOrient.width, height: autoOrient.height, widths }

  if (name === SHARE_IMAGE) {
    await original.clone().resize(1200, 630).jpeg({ quality: 82 }).toFile(path.join(OUTPUT, 'social-share.jpg'))
  }
  console.log(`${file}: ${widths.join(', ')}px`)
}

await writeFile('src/data/image-sizes.json', `${JSON.stringify(sizes, null, 2)}\n`)
console.log(`Done. ${files.length} photos ready.`)
