export function canCopyImage(): boolean {
  return typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write
}

export async function copyImageBlob(blobPromise: Promise<Blob>): Promise<void> {
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blobPromise })])
}

export async function copyText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}
