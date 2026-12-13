import { describe, expect, it } from 'vitest'
import { buildSvg } from '../src/core/svg/build'
import { computeMetrics } from '../src/core/svg/metrics'
import type { Scene } from '../src/core/svg/types'
import { getTheme } from '../src/core/themes/index'

const base: Scene = {
  code: 'const answer = 42\nconsole.log(answer)',
  language: 'typescript',
  theme: getTheme('vercel-dark'),
  fontSize: 14,
  padding: 64,
  lineNumbers: true,
  windowChrome: true,
  title: 'answer.ts',
  background: { kind: 'gradient', id: 'dusk' },
  tabSize: 2,
}

describe('svg build', () => {
  it('builds a sized svg with gradient, chrome and line numbers', () => {
    const metrics = computeMetrics(base, 8.4)
    const svg = buildSvg(base, metrics, '')
    expect(svg).toContain('<svg')
    expect(svg).toContain(`width="${metrics.width}"`)
    expect(svg).toContain('url(#bg-grad)')
    expect(svg).toContain('answer.ts')
    expect(svg).toContain('>1<')
    expect(svg).not.toContain('foreignObject')
  })

  it('handles empty code', () => {
    const scene = { ...base, code: '' }
    const svg = buildSvg(scene, computeMetrics(scene, 8.4), '')
    expect(svg).toContain('<svg')
  })
})
