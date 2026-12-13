import { describe, expect, it } from 'vitest'
import { decodeState, encodeState } from '../src/core/url/state'
import type { AppearanceState } from '../src/core/url/state'

const state: AppearanceState = {
  themeId: 'tokyo-night-dark',
  background: { kind: 'gradient', id: 'harbor' },
  padding: 32,
  fontSize: 16,
  darkMode: true,
  lineNumbers: true,
  windowChrome: false,
  languageChoice: 'swift',
  title: 'Hello <World> & friends',
}

describe('url state', () => {
  it('round trips code with emoji, newlines and script text', () => {
    const code = 'const hi = "there"\n// <script>alert(1)</script> caf\u00e9 \u{1f600}\nsecond line'
    const hash = encodeState(state, code)
    const decoded = decodeState(`#${hash}`)
    expect(decoded?.state).toEqual(state)
    expect(decoded?.code).toBe(code)
  })

  it('falls back on invalid values and never throws', () => {
    expect(decodeState('#theme=nope&padding=999')).toBeTruthy()
    expect(decodeState('not a hash %%%')).toBeTruthy()
    expect(decodeState('')).toBeUndefined()
  })
})
