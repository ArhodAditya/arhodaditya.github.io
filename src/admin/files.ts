import { encodeBase64, type Upload } from './github'

const MAX_BYTES = 12 * 1024 * 1024

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, '')
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .slice(0, 40) || 'file'

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('That picture couldn’t be opened. Try a JPG, PNG or WebP.'))
    }
    image.src = url
  })
}

/**
 * Gets a picked file ready to publish: big photos are scaled down and saved as WebP (transparency kept), so the
 * site stays fast without any manual resizing. PDFs and other files are kept exactly as they are.
 */
export async function prepareUpload(file: File, folder: string, maxWidth?: number): Promise<Upload & { width?: number; height?: number }> {
  if (file.size > MAX_BYTES) throw new Error('That file is over 12 MB. Pick a smaller one.')

  const stamp = Date.now().toString(36)
  const base = slugify(file.name)
  const resizable = file.type.startsWith('image/') && !/svg|gif/.test(file.type)

  let ext = (file.name.split('.').pop() || 'bin').toLowerCase()
  let width: number | undefined
  let height: number | undefined
  let blob: Blob = file

  if (resizable) {
    const image = await loadImage(file)
    width = image.naturalWidth
    height = image.naturalHeight
    const limit = maxWidth ?? 1600

    if (width > limit || file.size > 500 * 1024 || !/webp/.test(file.type)) {
      const scale = Math.min(1, limit / width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
      const webp = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', 0.86))
      if (webp && webp.type === 'image/webp' && webp.size < file.size * 1.1) {
        blob = webp
        ext = 'webp'
        width = canvas.width
        height = canvas.height
      }
    }
    URL.revokeObjectURL(image.src)
  }

  const bytes = new Uint8Array(await blob.arrayBuffer())
  const name = `${base}-${stamp}.${ext}`

  return {
    repoPath: `public/uploads/${folder}/${name}`,
    sitePath: `/uploads/${folder}/${name}`,
    base64: encodeBase64(bytes),
    blobUrl: URL.createObjectURL(blob),
    size: bytes.length,
    width,
    height,
  }
}

export const formatBytes = (bytes: number) =>
  bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
