import type { LanguageName } from 'sugar-high'

const BRACE_LANGUAGES = new Set<LanguageName>([
  'javascript',
  'typescript',
  'java',
  'c',
  'cpp',
  'csharp',
  'go',
  'rust',
  'swift',
  'kotlin',
  'php',
  'css',
  'vue',
  'svelte',
  'html',
  'glsl',
  'zig',
  'lua',
])

function formatBraces(code: string): string {
  const lines = code.replace(/\r\n?/g, '\n').split('\n')
  const out: string[] = []
  let depth = 0
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      if (out.length && out[out.length - 1] !== '') out.push('')
      continue
    }
    let current = depth
    if (/^[\]}),]/.test(line)) current = Math.max(0, depth - 1)
    out.push('  '.repeat(current) + line)
    const opens = (line.match(/[{[(]/g) ?? []).length
    const closes = (line.match(/[}\])]/g) ?? []).length
    depth = Math.max(0, depth + opens - closes)
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

function formatPython(code: string): string {
  const lines = code.replace(/\r\n?/g, '\n').split('\n')
  const out: string[] = []
  let depth = 0
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      if (out.length && out[out.length - 1] !== '') out.push('')
      continue
    }
    if (/^(else|elif|except|finally)\b/.test(line)) depth = Math.max(0, depth - 1)
    out.push('  '.repeat(depth) + line)
    if (line.endsWith(':')) depth += 1
  }
  return out.join('\n').trim()
}

function formatGeneric(code: string): string {
  return code
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, '').replace(/\t/g, '  '))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function formatCode(code: string, language: LanguageName): string {
  if (!code.trim()) return code
  if (language === 'json') {
    try {
      const parsed: unknown = JSON.parse(code)
      return JSON.stringify(parsed, null, 2)
    } catch {
      return formatGeneric(code)
    }
  }
  if (language === 'python' || language === 'ruby') {
    return language === 'python' ? formatPython(code) : formatGeneric(code)
  }
  if (BRACE_LANGUAGES.has(language)) return formatBraces(code)
  return formatGeneric(code)
}
