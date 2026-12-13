import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

let failed = false

function fail(message) {
  process.stdout.write(`${message}\n`)
  failed = true
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    const stat = statSync(path)
    if (stat.isDirectory()) {
      walk(path)
    } else if (/\.(ts|vue|scss|html)$/.test(path)) {
      const text = readFileSync(path, 'utf8')
      if (text.includes('\u2014') || text.includes('\u2013')) {
        fail(`${path}: contains a dash character`)
      }
      if (path.endsWith('copy.ts') && text.includes(' - ')) {
        fail(`${path}: contains a spaced hyphen`)
      }
      if (path.endsWith('.vue')) {
        const openMark = String.fromCharCode(60) + '!--'
        const closeMark = '--' + String.fromCharCode(62)
        let withoutComments = ''
        let rest = text
        while (rest.includes(openMark)) {
          const cut = rest.indexOf(openMark)
          withoutComments += rest.slice(0, cut)
          const afterOpen = rest.slice(cut + openMark.length)
          const closeIdx = afterOpen.indexOf(closeMark)
          rest = closeIdx >= 0 ? afterOpen.slice(closeIdx + closeMark.length) : ''
        }
        withoutComments += rest
        const start = withoutComments.indexOf('<template>')
        const end = withoutComments.indexOf('</template>')
        const template = start >= 0 && end > start ? withoutComments.slice(start, end) : ''
        let stripped = ''
        let inTag = false
        let quote = ''
        for (const ch of template) {
          if (inTag) {
            if (quote) {
              if (ch === quote) quote = ''
            } else if (ch === '"' || ch === "'") {
              quote = ch
            } else if (ch === '>') {
              inTag = false
              stripped += '<'
            }
          } else if (ch === '<') {
            inTag = true
          } else {
            stripped += ch
          }
        }
        const matches = stripped.matchAll(/<([^<]+)</g)
        for (const match of matches) {
          const content = match[1].trim()
          if (/[A-Za-z]/.test(content) && !content.includes('{{')) {
            fail(`${path}: template text is not bound from copy: ${content.slice(0, 60)}`)
          }
        }
      }
    }
  }
}

walk('src')
const index = readFileSync('index.html', 'utf8')
if (index.includes('\u2014') || index.includes('\u2013')) fail('index.html: contains a dash character')

if (failed) process.exit(1)
process.stdout.write('copy check passed\n')
