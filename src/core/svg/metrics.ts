import type { Metrics, Scene } from './types'

export function expandTabs(line: string, tabSize: number): string {
  let out = ''
  for (const ch of line) {
    if (ch === '\t') {
      const spaces = tabSize - (out.length % tabSize)
      out += ' '.repeat(spaces)
    } else {
      out += ch
    }
  }
  return out
}

export function normalizedLines(code: string, tabSize: number): string[] {
  const raw = code.replace(/\r\n?/g, '\n').split('\n')
  return raw.map((line) => expandTabs(line, tabSize).replace(/\s+$/g, ''))
}

export function estimateCharWidth(fontSize: number): number {
  return Math.round(fontSize * 0.62 * 100) / 100
}

export async function measureChar(fontSize: number): Promise<number> {
  try {
    await document.fonts.load(`${fontSize}px "Geist Mono Variable"`)
    const ctx = document.createElement('canvas').getContext('2d')
    if (!ctx) return estimateCharWidth(fontSize)
    ctx.font = `${fontSize}px "Geist Mono Variable", ui-monospace, monospace`
    const w = ctx.measureText('MMMMMMMMMM').width / 10
    return w > 0 ? w : estimateCharWidth(fontSize)
  } catch {
    return estimateCharWidth(fontSize)
  }
}

export function computeMetrics(scene: Scene, charW: number): Metrics {
  const lines = normalizedLines(scene.code, scene.tabSize)
  const lineCount = Math.max(1, lines.length)
  const maxCols = Math.max(1, ...lines.map((l) => l.length))
  const lineHeight = Math.round(scene.fontSize * 1.65)
  const digits = String(lineCount).length
  const gutter = scene.lineNumbers ? digits * charW + 28 : 0
  const chromeH = scene.windowChrome ? 44 : 0
  const panelPadX = 24
  const panelPadTop = scene.windowChrome ? chromeH + 16 : 20
  const panelPadBottom = 20
  const outer = scene.padding
  const width = Math.max(320, Math.round(outer * 2 + panelPadX * 2 + gutter + maxCols * charW))
  const height = Math.round(outer * 2 + panelPadTop + lineCount * lineHeight + panelPadBottom)
  const originX = outer + panelPadX + gutter
  const originY = outer + panelPadTop
  return {
    width,
    height,
    charW: Math.round(charW * 100) / 100,
    lineHeight,
    gutter,
    chromeH,
    panelPadX,
    panelPadTop,
    panelPadBottom,
    originX,
    originY,
    panelX: outer,
    panelY: outer,
    panelW: width - outer * 2,
    panelH: height - outer * 2,
    maxCols,
    lineCount,
    digits,
  }
}
