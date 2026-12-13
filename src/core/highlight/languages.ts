import { languages } from 'sugar-high/lang'
import type { LanguageName } from 'sugar-high'

export interface LanguageOption {
  id: LanguageName
  label: string
  search: string
  extension: string
}

const LABELS: Partial<Record<LanguageName, string>> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  css: 'CSS',
  python: 'Python',
  c: 'C',
  go: 'Go',
  glsl: 'GLSL',
  java: 'Java',
  rust: 'Rust',
  json: 'JSON',
  diff: 'Diff',
  shell: 'Shell',
  cpp: 'C++',
  csharp: 'C#',
  sql: 'SQL',
  html: 'HTML',
  vue: 'Vue',
  svelte: 'Svelte',
  yaml: 'YAML',
  markdown: 'Markdown',
  plaintext: 'Plain text',
  ruby: 'Ruby',
  kotlin: 'Kotlin',
  swift: 'Swift',
  php: 'PHP',
  toml: 'TOML',
  powershell: 'PowerShell',
  dockerfile: 'Dockerfile',
  graphql: 'GraphQL',
  hcl: 'HCL',
  zig: 'Zig',
  lua: 'Lua',
}

export const LANGUAGE_OPTIONS: LanguageOption[] = languages.map((entry) => {
  const label = LABELS[entry.id] ?? entry.id
  return {
    id: entry.id,
    label,
    search: `${label} ${entry.id} ${entry.extension} ${entry.aliases.join(' ')}`.toLowerCase(),
    extension: entry.extension,
  }
})

export function languageLabel(id: LanguageName): string {
  return LANGUAGE_OPTIONS.find((o) => o.id === id)?.label ?? id
}

export function extensionForLanguage(id: LanguageName): string {
  return LANGUAGE_OPTIONS.find((o) => o.id === id)?.extension ?? 'txt'
}

export function defaultFilename(id: LanguageName): string {
  return `index.${extensionForLanguage(id)}`
}
