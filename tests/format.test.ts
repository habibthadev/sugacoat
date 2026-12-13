import { describe, expect, it } from 'vitest'
import { formatCode } from '../src/core/format/format'

describe('formatCode', () => {
  it('indents brace languages', () => {
    const input = 'function main(){\nreturn 1\n}'
    expect(formatCode(input, 'typescript')).toBe('function main(){\n  return 1\n}')
  })

  it('formats json with two spaces', () => {
    expect(formatCode('{"a":1}', 'json')).toBe('{\n  "a": 1\n}')
  })

  it('indents python blocks', () => {
    const input = 'def f():\nreturn 1'
    expect(formatCode(input, 'python')).toBe('def f():\n  return 1')
  })

  it('trims trailing whitespace for other languages', () => {
    expect(formatCode('hello  \nworld\t', 'plaintext')).toBe('hello\nworld')
  })
})
