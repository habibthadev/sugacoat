import type { LanguageName } from 'sugar-high'

type Rule = readonly [LanguageName, number, RegExp]

const RULES: Rule[] = [
  ['shell', 12, /^#!.*\b(bash|sh|zsh)\b/m],
  ['shell', 8, /\b(echo|cd|mkdir|export|chmod)\b[^\n]*(\n|$)/],
  ['php', 14, /<\?php/],
  ['php', 6, /\$[a-zA-Z_][\w]*\s*=/],
  ['dockerfile', 14, /^FROM\s+\S+/m],
  ['dockerfile', 10, /^(RUN|COPY|WORKDIR|EXPOSE|CMD|ENTRYPOINT)\s+/m],
  ['diff', 14, /^@@ -\d+/m],
  ['diff', 10, /^\+\+\+ |^--- /m],
  ['sql', 12, /\bSELECT\b[\s\S]{0,300}\bFROM\b/i],
  ['sql', 10, /\b(INSERT INTO|CREATE TABLE|UPDATE\s+\w+\s+SET|DELETE FROM)\b/i],
  ['graphql', 12, /\b(query|mutation|subscription)\s+\w+\s*\{/],
  ['graphql', 8, /\b(type|input|enum)\s+\w+\s*\{/],
  ['html', 12, /<!doctype html/i],
  ['html', 8, /<\/?(div|section|article|header|footer|main|span|p|a|ul|li)\b[^>]*>/],
  ['vue', 14, /<template>|<script setup/],
  ['svelte', 14, /<script>\s*let\s+\w+\s*=|<svelte:head/],
  ['css', 10, /[.#][\w-]+\s*\{[^}]*:[^}]*\}/],
  ['css', 8, /(--[\w-]+:|@media\b|display\s*:\s*(flex|grid|block))/],
  ['json', 10, /^\s*\{[\s\S]*"[^"]+"\s*:/m],
  ['json', 6, /^\s*\[[^\]]*"[^"]+"\s*:/m],
  ['yaml', 10, /^[a-zA-Z_][\w-]*:\s+\S.*$/m],
  ['yaml', 6, /^-\s+[a-zA-Z_][\w-]*:/m],
  ['toml', 10, /^\[[a-zA-Z0-9_.-]+\]\s*$/m],
  ['toml', 6, /^[a-zA-Z_][\w.-]*\s*=\s*("[^"]*"|\d+|true|false)\s*$/m],
  ['markdown', 10, /^#{1,6}\s+\S/m],
  ['markdown', 8, /\[.+\]\(.+\)/],
  ['markdown', 6, /^```/m],
  ['python', 12, /^\s*(def|async def|class)\s+\w+.*:\s*$/m],
  ['python', 10, /\b(print|len|range|import os|from __future__)\b/],
  ['python', 8, /:\s*(\n\s+)(return|raise|pass)\b/],
  ['rust', 14, /\bfn\s+\w+\s*\(/],
  ['rust', 12, /\blet mut\b|\bimpl\s+\w+|\buse std::/],
  ['rust', 8, /->\s*(Result|Option|String)/],
  ['go', 14, /^package\s+\w+/m],
  ['go', 12, /\bfunc\s+(\([^)]*\)\s*)?\w+\s*\(/],
  ['go', 10, /:=|fmt\.Print/],
  ['swift', 14, /import SwiftUI|import UIKit/],
  ['swift', 10, /\b(func|var|let)\s+\w+.*->|struct\s+\w+\s*:\s*View/],
  ['swift', 8, /@State\b|@Binding\b/],
  ['kotlin', 12, /\bfun\s+\w+\s*\(/],
  ['kotlin', 10, /\bval\s+\w+\s*[:=]|\bvararg\b|package\s+[\w.]+/],
  ['java', 12, /\bpublic\s+(class|static)\b/],
  ['java', 10, /\bSystem\.out\.println\(|public\s+void\s+main/],
  ['c', 12, /#include\s*<(stdio|stdlib|string|math|stdint)\.h>/],
  ['c', 10, /\bprintf\s*\(|\bint main\s*\(void\)/],
  ['cpp', 14, /#include\s*<(iostream|vector|string|map|algorithm)>|std::(cout|cerr|vector|string)/],
  ['cpp', 10, /\bnamespace\s+\w+\s*\{|template\s*</],
  ['csharp', 12, /using System;|namespace\s+[\w.]+\s*\{/],
  ['csharp', 10, /\bConsole\.WriteLine\(|class\s+\w+\s*\{/],
  ['ruby', 12, /\brequire\s+['"]|def\s+\w+|end\s*$/m],
  ['ruby', 8, /\bputs\s+|#\{[^}]+\}/],
  ['php', 8, /\becho\s+['"]/],
  ['powershell', 12, /\$(env:|_{2}|[a-z]+)\b|Write-Host|Get-ChildItem/],
  ['lua', 10, /\blocal\s+\w+\s*=|function\s+\w+\s*\([\w,\s]*\)|print\(/],
  ['lua', 6, /\bend\s*$/m],
  ['zig', 12, /const std = @import\("std"\);|pub fn main/],
  ['zig', 8, /@import\("std"\)|std\.debug\.print/],
  ['hcl', 10, /\b(resource|provider|variable)\s+"[^"]+"/],
  ['glsl', 12, /void main\s*\(\s*\)\s*\{|gl_Position|uniform\s+(float|vec[234])/],
  ['typescript', 12, /\binterface\s+\w+\s*\{[^}]*:\s*(string|number|boolean)/],
  ['typescript', 12, /:\s*(string|number|boolean|void|unknown)\b/],
  ['typescript', 10, /\b(as const|satisfies|enum\s+\w+|type\s+\w+\s*=)/],
  ['javascript', 10, /\b(const|let|var)\s+\w+\s*=|function\s+\w+\s*\(/],
  ['javascript', 8, /=>\s*\{|console\.log\(|require\(/],
  ['swift', 6, /\bguard\s+let\b/],
]

export function detectLanguage(code: string): LanguageName {
  if (!code.trim()) return 'plaintext'
  if (/^\s*\{[\s\S]*\}\s*$/.test(code.trim())) {
    let parsed: unknown
    try {
      parsed = JSON.parse(code)
    } catch {
      parsed = undefined
    }
    if (parsed !== null && typeof parsed === 'object') return 'json'
  }
  const scores = new Map<LanguageName, number>()
  for (const [id, weight, pattern] of RULES) {
    if (pattern.test(code)) {
      scores.set(id, (scores.get(id) ?? 0) + weight)
    }
  }
  let best: LanguageName = 'plaintext'
  let bestScore = 0
  for (const [id, score] of scores) {
    if (score > bestScore) {
      bestScore = score
      best = id
    }
  }
  if (bestScore < 10) return 'plaintext'
  if (best === 'c' && /std::|iostream|template</.test(code)) return 'cpp'
  if (best === 'typescript' && !/:\s*(string|number|boolean|void|unknown)|\binterface\b|\btype\s+\w+\s*=|as const|satisfies/.test(code)) {
    return 'javascript'
  }
  return best
}
