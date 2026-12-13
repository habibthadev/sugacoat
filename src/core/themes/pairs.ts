import type { ThemeId } from './types'

export const DARK_PAIR: Record<ThemeId, ThemeId> = {
  'taffy-light': 'taffy-dark',
  'taffy-dark': 'taffy-dark',
  'vercel-light': 'vercel-dark',
  'vercel-dark': 'vercel-dark',
  'vscode-light': 'vscode-dark',
  'vscode-dark': 'vscode-dark',
  'one-dark-pro-light': 'one-dark-pro-dark',
  'one-dark-pro-dark': 'one-dark-pro-dark',
  'monokai-light': 'monokai-dark',
  'monokai-dark': 'monokai-dark',
  'minimal-light': 'minimal-dark',
  'minimal-dark': 'minimal-dark',
  'gruvbox-light': 'gruvbox-dark',
  'gruvbox-dark': 'gruvbox-dark',
  'tokyo-night-light': 'tokyo-night-dark',
  'tokyo-night-dark': 'tokyo-night-dark',
  'nord-light': 'nord-light',
  'soft-minimal': 'soft-minimal',
}

export const LIGHT_PAIR: Record<ThemeId, ThemeId> = {
  'taffy-dark': 'taffy-light',
  'taffy-light': 'taffy-light',
  'vercel-dark': 'vercel-light',
  'vercel-light': 'vercel-light',
  'vscode-dark': 'vscode-light',
  'vscode-light': 'vscode-light',
  'one-dark-pro-dark': 'one-dark-pro-light',
  'one-dark-pro-light': 'one-dark-pro-light',
  'monokai-dark': 'monokai-light',
  'monokai-light': 'monokai-light',
  'minimal-dark': 'minimal-light',
  'minimal-light': 'minimal-light',
  'gruvbox-dark': 'gruvbox-light',
  'gruvbox-light': 'gruvbox-light',
  'tokyo-night-dark': 'tokyo-night-light',
  'tokyo-night-light': 'tokyo-night-light',
  'nord-light': 'nord-light',
  'soft-minimal': 'soft-minimal',
}

export function pairedTheme(current: ThemeId, dark: boolean): ThemeId {
  return dark ? DARK_PAIR[current] : LIGHT_PAIR[current]
}
