import { z } from 'zod'
import type { LanguageName } from 'sugar-high'
import { getWallpaper } from '../backgrounds/wallpapers'
import { getGradient } from '../backgrounds/gradients'
import { isThemeId } from '../themes/index'
import type { ThemeId } from '../themes/types'
import type { BackgroundSpec } from '../backgrounds/types'
import { languageIds } from '../highlight/tokenize'
import type { FontSize, PaddingSize } from '../svg/types'

export type LanguageChoice = 'auto' | LanguageName

export interface AppearanceState {
  themeId: ThemeId
  background: BackgroundSpec
  padding: PaddingSize
  fontSize: FontSize
  darkMode: boolean
  lineNumbers: boolean
  windowChrome: boolean
  languageChoice: LanguageChoice
  title: string
}

export const DEFAULT_STATE: AppearanceState = {
  themeId: 'vercel-dark',
  background: { kind: 'none' },
  padding: 64,
  fontSize: 14,
  darkMode: true,
  lineNumbers: false,
  windowChrome: true,
  languageChoice: 'auto',
  title: '',
}

const MAX_CODE = 20000

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  const chunk = 32768
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function decodeBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/')
  const full = padded + '='.repeat((4 - (padded.length % 4)) % 4)
  const binary = atob(full)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeState(state: AppearanceState, code: string): string {
  const params = new URLSearchParams()
  params.set('theme', state.themeId)
  const bg = state.background
  params.set(
    'bg',
    bg.kind === 'none'
      ? 'none'
      : bg.kind === 'solid'
        ? `solid:${bg.color}`
        : bg.kind === 'gradient'
          ? `gradient:${bg.id}`
          : `wallpaper:${bg.id}`,
  )
  params.set('padding', String(state.padding))
  params.set('size', String(state.fontSize))
  params.set('dark', state.darkMode ? '1' : '0')
  params.set('lines', state.lineNumbers ? '1' : '0')
  params.set('chrome', state.windowChrome ? '1' : '0')
  params.set('lang', state.languageChoice)
  params.set('title', state.title)
  params.set('code', encodeBase64Url(code))
  return params.toString()
}

const paddingSchema = z.union([z.literal(16), z.literal(32), z.literal(64), z.literal(128)])
const fontSchema = z.union([z.literal(12), z.literal(14), z.literal(16), z.literal(18), z.literal(20)])

function parseBackground(raw: string | null): BackgroundSpec {
  if (!raw || raw === 'none') return { kind: 'none' }
  const parts = raw.split(':')
  const kind = parts[0] ?? ''
  const rest = parts[1]
  if (kind === 'solid' && rest && /^#[0-9a-f]{3,8}$/i.test(rest)) return { kind: 'solid', color: rest }
  if (kind === 'gradient' && rest && getGradient(rest)) return { kind: 'gradient', id: rest }
  if (kind === 'wallpaper' && rest && getWallpaper(rest)) return { kind: 'wallpaper', id: rest }
  return DEFAULT_STATE.background
}

export interface DecodedState {
  state: AppearanceState
  code: string
}

export function decodeState(hash: string): DecodedState | undefined {
  try {
    const clean = hash.replace(/^#/, '')
    if (!clean) return undefined
    const params = new URLSearchParams(clean)
    const themeRaw = params.get('theme') ?? ''
    const langRaw = params.get('lang') ?? 'auto'
    const foundLanguage = languageIds().find((id) => id === langRaw)
    const languageChoice: LanguageChoice =
      langRaw === 'auto' ? 'auto' : (foundLanguage ?? 'auto')
    const state: AppearanceState = {
      themeId: isThemeId(themeRaw) ? themeRaw : DEFAULT_STATE.themeId,
      background: parseBackground(params.get('bg')),
      padding: paddingSchema.catch(DEFAULT_STATE.padding).parse(Number(params.get('padding'))),
      fontSize: fontSchema.catch(DEFAULT_STATE.fontSize).parse(Number(params.get('size'))),
      darkMode: params.get('dark') !== '0',
      lineNumbers: params.get('lines') === '1',
      windowChrome: params.get('chrome') !== '0',
      languageChoice,
      title: (params.get('title') ?? DEFAULT_STATE.title).slice(0, 80),
    }
    let code = ''
    const rawCode = params.get('code')
    if (rawCode) {
      try {
        code = decodeBase64Url(rawCode).slice(0, MAX_CODE)
      } catch {
        code = ''
      }
    }
    return { state, code }
  } catch {
    return undefined
  }
}
