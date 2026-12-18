import { mkdir, writeFile, unlink } from 'node:fs/promises'
import { join, resolve, normalize, sep } from 'node:path'
import sharp from 'sharp'

/** Yuklangan fayllar: DATA_DIR/uploads, sayt manzili: /uploads/... */
export function uploadsDir() {
  return resolve(dataDir(), 'uploads')
}

/** /uploads/... manzilni diskdagi xavfsiz yo'lga aylantiradi (papkadan tashqariga chiqib bo'lmaydi) */
export function safeUploadPath(rel: string) {
  const root = uploadsDir()
  const full = normalize(join(root, rel))
  if (full !== root && !full.startsWith(root + sep)) return null
  return full
}

/** Sertifikat/diplom skanlari: och fon va past entropiya */
async function isDocument(buf: Buffer) {
  const st = await sharp(buf).stats()
  const mean = st.channels.slice(0, 3).reduce((a, c) => a + c.mean, 0) / 3
  return st.entropy < 6 || mean > 200
}

/** Rasmni 1200px va 600px webp qilib saqlaydi */
export async function saveImage(input: Buffer, folder: string, base: string) {
  const dir = join(uploadsDir(), folder)
  await mkdir(dir, { recursive: true })
  const full = await sharp(input).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true })
  const thumb = await sharp(input).rotate().resize({ width: 600, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer()
  await writeFile(join(dir, `${base}.webp`), full.data)
  await writeFile(join(dir, `${base}-thumb.webp`), thumb)
  return {
    src: `/uploads/${folder}/${base}.webp`,
    thumb: `/uploads/${folder}/${base}-thumb.webp`,
    w: full.info.width,
    h: full.info.height,
    ...((await isDocument(thumb)) && { doc: true }),
  }
}

/** Portret (3:4) — xodimlar uchun */
export async function savePortrait(input: Buffer, folder: 'staff' | 'pride') {
  const dir = join(uploadsDir(), folder)
  const base = folder
  await mkdir(dir, { recursive: true })
  const name = `${base}-${Date.now().toString(36)}.webp`
  await sharp(input).rotate().resize(600, 800, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(join(dir, name))
  return `/uploads/${folder}/${name}`
}

/** PDF hujjat */
export async function savePdf(input: Buffer, base: string) {
  if (input.subarray(0, 5).toString() !== '%PDF-') throw createError({ statusCode: 422, statusMessage: 'Faqat PDF fayl qabul qilinadi' })
  const dir = join(uploadsDir(), 'docs')
  await mkdir(dir, { recursive: true })
  const name = `${base.replace(/[^a-z0-9-]/gi, '').slice(0, 40) || 'doc'}-${Date.now().toString(36)}.pdf`
  await writeFile(join(dir, name), input)
  return `/uploads/docs/${name}`
}

export async function removeUpload(url: string | null | undefined) {
  if (!url?.startsWith('/uploads/')) return
  const p = safeUploadPath(url.slice('/uploads/'.length))
  if (p) await unlink(p).catch(() => {})
}
