export interface PngResult {
  blob: Blob
  scale: 1 | 2 | 3
  lowered: boolean
}

export async function svgToPng(
  svg: string,
  width: number,
  height: number,
  requested: 2 | 3,
): Promise<PngResult> {
  const maxEdge = 8192
  let scale: 1 | 2 | 3 = requested
  while (scale > 1 && (width * scale > maxEdge || height * scale > maxEdge)) {
    scale = scale === 3 ? 2 : 1
  }
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const img = new Image()
    img.decoding = 'async'
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = () => reject(new Error('svg decode failed'))
      img.src = url
    })
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('no 2d context')
    ctx.fillStyle = 'rgba(0,0,0,0)'
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'),
    )
    return { blob, scale, lowered: scale !== requested }
  } finally {
    URL.revokeObjectURL(url)
  }
}
