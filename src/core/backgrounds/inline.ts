export async function inlineWallpaper(src: string): Promise<string> {
  const img = new Image()
  img.decoding = 'async'
  img.src = src
  await img.decode()
  const maxEdge = 2400
  const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight))
  const width = Math.max(1, Math.round(img.naturalWidth * scale))
  const height = Math.max(1, Math.round(img.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return src
  ctx.drawImage(img, 0, 0, width, height)
  const webp = canvas.toDataURL('image/webp', 0.86)
  if (webp.startsWith('data:image/webp')) return webp
  return src
}

export async function resolveWallpaperSrc(src: string): Promise<string> {
  if (src.startsWith('data:')) return src
  try {
    return await inlineWallpaper(src)
  } catch {
    return src
  }
}
