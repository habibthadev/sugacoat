import { describe, expect, it } from 'vitest'
import { exportFilename } from '../src/core/export/filename'

describe('exportFilename', () => {
  it('builds a dated filename', () => {
    const name = exportFilename('TypeScript', 'png', new Date(2026, 0, 5, 9, 7))
    expect(name).toBe('sugacoat-typescript-20260105-0907.png')
  })
})
