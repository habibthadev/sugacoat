import type { WallpaperOption } from './types'

const modules = import.meta.glob<string>('/src/assets/wallpapers/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

function labelFromPath(path: string): string {
  const file = path.split('/').pop()?.replace(/\.webp$/i, '') ?? path
  return file
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()
}

function idFromPath(path: string): string {
  return path
    .split('/')
    .pop()
    ?.replace(/\.webp$/i, '') ?? path
}

export const WALLPAPERS: WallpaperOption[] = Object.entries(modules).map(([path, src]) => ({
  id: idFromPath(path),
  label: labelFromPath(path),
  src,
}))

export function getWallpaper(id: string): WallpaperOption | undefined {
  return WALLPAPERS.find((w) => w.id === id)
}
