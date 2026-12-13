import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const roots = ['src', 'tests', 'scripts']
const exts = new Set(['.ts', '.vue', '.scss', '.mjs', '.md'])
let failed = false

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    const stat = statSync(path)
    if (stat.isDirectory()) {
      walk(path)
    } else if (exts.has(path.slice(path.lastIndexOf('.')))) {
      const lines = readFileSync(path, 'utf8').split('\n').length
      if (lines > 300) {
        process.stdout.write(`${path}: ${lines} lines (max 300)\n`)
        failed = true
      }
    }
  }
}

for (const root of roots) {
  if (existsSync(root)) walk(root)
}

if (failed) process.exit(1)
process.stdout.write('line check passed\n')
