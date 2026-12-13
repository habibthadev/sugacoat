export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function isSafeColor(value: string): boolean {
  return /^#[0-9a-f]{3,8}$/i.test(value)
}

export function safeColor(value: string, fallback: string): string {
  return isSafeColor(value) ? value : fallback
}
