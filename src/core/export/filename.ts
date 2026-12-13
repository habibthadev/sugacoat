import { APP_NAME } from '../../content/copy'

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32)
}

export function exportFilename(language: string, ext: 'png' | 'svg', date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`
  const base = slug(APP_NAME) || 'sugacoat'
  const lang = slug(language) || 'code'
  return `${base}-${lang}-${stamp}.${ext}`
}
