export type ThemeId =
  | 'taffy-light' | 'taffy-dark' | 'vercel-light' | 'vercel-dark' | 'vscode-light' | 'vscode-dark' | 'one-dark-pro-light' | 'one-dark-pro-dark' | 'monokai-light' | 'monokai-dark' | 'minimal-light' | 'minimal-dark' | 'gruvbox-light' | 'gruvbox-dark' | 'tokyo-night-light' | 'tokyo-night-dark' | 'nord-light' | 'soft-minimal'

export interface CodeTheme {
  id: ThemeId
  label: string
  appearance: 'dark' | 'light'
  bg: string
  identifier: string
  sign: string
  keyword: string
  class: string
  property: string
  entity: string
  jsxliterals: string
  string: string
  comment: string
  lineNumber: string
}
