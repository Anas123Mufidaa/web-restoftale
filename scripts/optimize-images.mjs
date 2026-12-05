import { mkdir, readdir, stat } from 'node:fs/promises'
import { dirname, join, parse, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PRODUCT_SOURCE = join(root, 'assets-source/products')
const PRODUCT_OUTPUT = join(root, 'src/assets/images/products')
const PRODUCT_WIDTHS = [480, 960, 1440]
const LOGO_SOURCE = join(root, 'assets-source/brand/rest-of-tale-logo.png')
const LOGO_OUTPUT = join(root, 'src/assets/brand/rest-of-tale-logo.png')
const LOGO_WIDTH = 760
async function optimizeProducts() {
  await mkdir(PRODUCT_OUTPUT, {
    recursive: true,
  })
  const files = (await readdir(PRODUCT_SOURCE)).filter((file) => /\.(jpe?g|png)$/i.test(file))
  for (const file of files) {
    const { name } = parse(file)
    for (const width of PRODUCT_WIDTHS) {
      const output = join(PRODUCT_OUTPUT, `${name}-${width}.webp`)
      await sharp(join(PRODUCT_SOURCE, file))
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({
          quality: 78,
          effort: 6,
        })
        .toFile(output)
      const { size } = await stat(output)
      console.log(`${name}-${width}.webp ${(size / 1024).toFixed(1)} KB`)
    }
  }
}
async function optimizeLogo() {
  await mkdir(dirname(LOGO_OUTPUT), {
    recursive: true,
  })
  await sharp(LOGO_SOURCE)
    .resize({
      width: LOGO_WIDTH,
    })
    .png({
      compressionLevel: 9,
      palette: false,
    })
    .toFile(LOGO_OUTPUT)
  const meta = await sharp(LOGO_OUTPUT).metadata()
  const { size } = await stat(LOGO_OUTPUT)
  console.log(`logo ${meta.width}x${meta.height} ${(size / 1024).toFixed(1)} KB`)
}
await optimizeLogo()
await optimizeProducts()
