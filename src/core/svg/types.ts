import type { LanguageName } from 'sugar-high'
import type { BackgroundSpec } from '../backgrounds/types'
import type { CodeTheme } from '../themes/types'

export type FontSize = 12 | 14 | 16 | 18 | 20
export type PaddingSize = 16 | 32 | 64 | 128

export interface Scene {
  code: string
  language: LanguageName
  theme: CodeTheme
  fontSize: FontSize
  padding: PaddingSize
  lineNumbers: boolean
  windowChrome: boolean
  title: string
  background: BackgroundSpec
  tabSize: 2 | 4
}

export interface Metrics {
  width: number
  height: number
  charW: number
  lineHeight: number
  gutter: number
  chromeH: number
  panelPadX: number
  panelPadTop: number
  panelPadBottom: number
  originX: number
  originY: number
  panelX: number
  panelY: number
  panelW: number
  panelH: number
  maxCols: number
  lineCount: number
  digits: number
}
