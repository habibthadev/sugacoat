import monoUrl from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'

let cached: string | undefined
let pending: Promise<string> | undefined

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunk = 32768
  for (let i = 0; i < bytes.length; i += chunk) {
    const slice = bytes.subarray(i, i + chunk)
    binary += String.fromCharCode(...slice)
  }
  return btoa(binary)
}

export async function getFontCss(): Promise<string> {
  if (cached !== undefined) return cached
  if (pending) return pending
  pending = (async () => {
    try {
      const buf = await (await fetch(monoUrl)).arrayBuffer()
      const b64 = bytesToBase64(new Uint8Array(buf))
      cached = `@font-face{font-family:"Geist Mono Variable";font-weight:100 900;font-style:normal;src:url(data:font/woff2;base64,${b64}) format("woff2")}`
    } catch {
      cached = ''
    }
    return cached
  })()
  return pending
}
