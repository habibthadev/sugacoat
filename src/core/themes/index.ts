import { TAFFY_LIGHT } from './taffy-light'
import { TAFFY_DARK } from './taffy-dark'
import { VERCEL_LIGHT } from './vercel-light'
import { VERCEL_DARK } from './vercel-dark'
import { VSCODE_LIGHT } from './vscode-light'
import { VSCODE_DARK } from './vscode-dark'
import { ONE_DARK_PRO_LIGHT } from './one-dark-pro-light'
import { ONE_DARK_PRO_DARK } from './one-dark-pro-dark'
import { MONOKAI_LIGHT } from './monokai-light'
import { MONOKAI_DARK } from './monokai-dark'
import { MINIMAL_LIGHT } from './minimal-light'
import { MINIMAL_DARK } from './minimal-dark'
import { GRUVBOX_LIGHT } from './gruvbox-light'
import { GRUVBOX_DARK } from './gruvbox-dark'
import { TOKYO_NIGHT_LIGHT } from './tokyo-night-light'
import { TOKYO_NIGHT_DARK } from './tokyo-night-dark'
import { NORD_LIGHT_LIGHT } from './nord-light'
import { SOFT_MINIMAL_LIGHT } from './soft-minimal'
import type { CodeTheme, ThemeId } from './types'

export type { CodeTheme, ThemeId } from './types'

export const THEMES: CodeTheme[] = [TAFFY_LIGHT, TAFFY_DARK, VERCEL_LIGHT, VERCEL_DARK, VSCODE_LIGHT, VSCODE_DARK, ONE_DARK_PRO_LIGHT, ONE_DARK_PRO_DARK, MONOKAI_LIGHT, MONOKAI_DARK, MINIMAL_LIGHT, MINIMAL_DARK, GRUVBOX_LIGHT, GRUVBOX_DARK, TOKYO_NIGHT_LIGHT, TOKYO_NIGHT_DARK, NORD_LIGHT_LIGHT, SOFT_MINIMAL_LIGHT]

export function getTheme(id: ThemeId): CodeTheme {
  return THEMES.find((t) => t.id === id) ?? VERCEL_DARK
}

export function isThemeId(value: string): value is ThemeId {
  return THEMES.some((t) => t.id === value)
}
