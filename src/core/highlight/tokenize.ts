import { parse } from 'sugar-high/core'
import type { ParsedCode } from 'sugar-high/core'
import { languages } from 'sugar-high/lang'
import type { LanguageName } from 'sugar-high'

export function tokenize(code: string, id: LanguageName): ParsedCode {
  const entry = languages.find((l) => l.id === id)
  return parse(code, entry?.config)
}

export function languageIds(): LanguageName[] {
  return languages.map((l) => l.id)
}
