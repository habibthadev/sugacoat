import { describe, expect, it } from 'vitest'
import { contrast } from '../src/core/a11y/contrast'
import { THEMES } from '../src/core/themes/index'

describe('theme contrast', () => {
  it.each(THEMES.map((t) => [t.id, t] as const))('theme %s meets 4.5 to 1', (_id, theme) => {
    const colors = [
      theme.identifier,
      theme.sign,
      theme.keyword,
      theme.class,
      theme.property,
      theme.entity,
      theme.jsxliterals,
      theme.string,
      theme.comment,
      theme.lineNumber,
    ]
    for (const color of colors) {
      expect(contrast(color, theme.bg), `${theme.id} ${color}`).toBeGreaterThanOrEqual(4.5)
    }
  })
})
