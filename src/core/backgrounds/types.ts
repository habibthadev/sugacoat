export type BackgroundSpec =
  | { kind: 'none' }
  | { kind: 'solid'; color: string }
  | { kind: 'gradient'; id: string }
  | { kind: 'wallpaper'; id: string; src?: string }

export interface GradientDef {
  id: string
  label: string
  stops: string[]
  angle?: number
}

export interface WallpaperOption {
  id: string
  label: string
  src: string
}

export const SOLID_COLORS: { id: string; label: string; value: string }[] = [
  { id: 'black', label: 'Black', value: '#111111' },
  { id: 'white', label: 'White', value: '#ffffff' },
  { id: 'paper', label: 'Paper', value: '#fafafa' },
  { id: 'ink', label: 'Ink', value: '#18181b' },
  { id: 'blue', label: 'Accent blue', value: '#3452e5' },
  { id: 'sand', label: 'Sand', value: '#f5e9da' },
  { id: 'forest', label: 'Forest', value: '#14532d' },
  { id: 'plum', label: 'Plum', value: '#581c87' },
]
