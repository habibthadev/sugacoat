import { describe, expect, it } from 'vitest'
import { buildSvg } from '../src/core/svg/build'
import { computeMetrics } from '../src/core/svg/metrics'
import type { Scene } from '../src/core/svg/types'
import { getTheme } from '../src/core/themes/index'

function scene(code: string, title: string): Scene {
  return {
    code,
    language: 'typescript',
    theme: getTheme('vercel-dark'),
    fontSize: 14,
    padding: 64,
    lineNumbers: false,
    windowChrome: true,
    title,
    background: { kind: 'none' },
    tabSize: 2,
  }
}

describe('svg escaping', () => {
  it('escapes script and attribute injection', () => {
    const s = scene('</text><script>alert(1)</script><img src=x onerror=alert(1)>', '"><svg onload=alert(1)>')
    const svg = buildSvg(s, computeMetrics(s, 8.4), '')
    expect(svg).not.toContain('<script')
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
    expect(doc.querySelectorAll('script').length).toBe(0)
    const all = doc.querySelectorAll('*')
    const handlers: string[] = []
    all.forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        if (attr.name.startsWith('on')) handlers.push(attr.name)
      }
    })
    expect(handlers).toEqual([])
  })
})
