import type { TokenType } from 'sugar-high/core'
import { getGradient } from '../backgrounds/gradients'
import { getWallpaper } from '../backgrounds/wallpapers'
import { LANGUAGE_ARTWORK } from '../highlight/iconArtwork'
import { tokenize } from '../highlight/tokenize'
import { esc, safeColor } from './escape'
import { normalizedLines } from './metrics'
import type { Metrics, Scene } from './types'
import type { CodeTheme } from '../themes/types'

function tokenColor(theme: CodeTheme, type: TokenType): string {
  switch (type) {
    case 'keyword':
      return theme.keyword
    case 'string':
      return theme.string
    case 'class':
      return theme.class
    case 'property':
      return theme.property
    case 'entity':
      return theme.entity
    case 'jsxliterals':
      return theme.jsxliterals
    case 'comment':
      return theme.comment
    case 'sign':
    case 'break':
      return theme.sign
    default:
      return theme.identifier
  }
}

export function renderBackground(scene: Scene, m: Metrics): string {
  const bg = scene.background
  if (bg.kind === 'none') return ''
  if (bg.kind === 'solid') {
    return `<rect width="${m.width}" height="${m.height}" fill="${esc(safeColor(bg.color, '#111111'))}"/>`
  }
  if (bg.kind === 'gradient') {
    const grad = getGradient(bg.id)
    if (!grad) return ''
    const stops = grad.stops
      .map((color, i) => {
        const offset = grad.stops.length === 1 ? 0 : Math.round((i / (grad.stops.length - 1)) * 100)
        return `<stop offset="${offset}%" stop-color="${esc(safeColor(color, '#000000'))}"/>`
      })
      .join('')
    return `<defs><linearGradient id="bg-grad" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs><rect width="${m.width}" height="${m.height}" fill="url(#bg-grad)"/>`
  }
  const wp = getWallpaper(bg.id)
  const src = bg.src ?? wp?.src ?? ''
  if (!src) return ''
  return `<image href="${esc(src)}" x="0" y="0" width="${m.width}" height="${m.height}" preserveAspectRatio="xMidYMid slice"/>`
}

export function renderPanel(scene: Scene, m: Metrics): string {
  return `<rect x="${m.panelX}" y="${m.panelY}" width="${m.panelW}" height="${m.panelH}" rx="12" fill="${esc(safeColor(scene.theme.bg, '#000000'))}" stroke="rgba(127,127,127,0.14)" stroke-width="1"/>`
}

export function renderChrome(scene: Scene, m: Metrics): string {
  if (!scene.windowChrome) return ''
  const cy = m.panelY + 22
  const dots = ['#ff5f57', '#febc2e', '#28c840']
    .map((color, i) => `<circle cx="${m.panelX + 22 + i * 20}" cy="${cy}" r="6" fill="${color}"/>`)
    .join('')
  const title = scene.title.trim()
  const artwork = LANGUAGE_ARTWORK[scene.language]
  const iconX = m.panelX + 80
  const iconSize = 18
  const scale = artwork ? iconSize / artwork.width : 1
  const iconChip = artwork
    ? `<clipPath id="lang-icon-clip"><rect x="${iconX}" y="${cy - 9}" width="${iconSize}" height="${iconSize}" rx="4"/></clipPath><g clip-path="url(#lang-icon-clip)"><g transform="translate(${iconX} ${cy - 9}) scale(${scale})" color="${esc(safeColor(scene.theme.sign, '#888888'))}">${artwork.body}</g></g>`
    : ''
  const titleText = title
    ? `<text class="ui-title" x="${m.panelX + 106}" y="${cy + 4}" fill="${esc(safeColor(scene.theme.sign, '#888888'))}">${esc(title)}</text>`
    : ''
  return `${dots}${iconChip}${titleText}`
}

export function renderLines(scene: Scene, m: Metrics): string {
  const normalized = normalizedLines(scene.code, scene.tabSize).join('\n')
  const parsed = tokenize(normalized, scene.language)
  const parts: string[] = []
  parsed.lines.forEach((line, lineIndex) => {
    const y = Math.round(m.originY + lineIndex * m.lineHeight + scene.fontSize * 0.9)
    if (scene.lineNumbers) {
      parts.push(
        `<text x="${Math.round(m.originX - 14)}" y="${y}" text-anchor="end" fill="${esc(safeColor(scene.theme.lineNumber, '#888888'))}">${lineIndex + 1}</text>`,
      )
    }
    let col = 0
    const lineParts: string[] = []
    for (const token of line.tokens) {
      const len = token.value.length
      if (token.type !== 'space' && token.type !== 'break' && token.value.trim().length > 0) {
        const x = Math.round((m.originX + col * m.charW) * 100) / 100
        const color = tokenColor(scene.theme, token.type)
        lineParts.push(`<tspan x="${x}" fill="${esc(safeColor(color, '#ffffff'))}">${esc(token.value)}</tspan>`)
      }
      col += len
    }
    if (lineParts.length) {
      parts.push(`<text x="${Math.round(m.originX * 100) / 100}" y="${y}">${lineParts.join('')}</text>`)
    }
  })
  return parts.join('')
}

export function buildSvg(scene: Scene, m: Metrics, fontCss: string): string {
  const title = scene.title.trim() || 'Code snippet'
  const style = `${fontCss}text{font-family:"Geist Mono Variable",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:${scene.fontSize}px;white-space:pre}.ui-title{font-family:"Geist Variable",ui-sans-serif,system-ui,sans-serif;font-size:13px;font-weight:500;letter-spacing:-0.01em}.lang-icon-text{font-size:8px;font-weight:600;letter-spacing:0}`
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${m.width}" height="${m.height}" viewBox="0 0 ${m.width} ${m.height}" role="img" aria-label="${esc(title)}">`,
    `<style>${style}</style>`,
    renderBackground(scene, m),
    renderPanel(scene, m),
    renderChrome(scene, m),
    `<g>${renderLines(scene, m)}</g>`,
    `</svg>`,
  ].join('')
}
