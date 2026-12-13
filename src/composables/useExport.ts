import { copyImageBlob, canCopyImage, copyText } from '../core/export/clipboard'
import { downloadBlob, downloadText } from '../core/export/download'
import { exportFilename } from '../core/export/filename'
import { svgToPng } from '../core/export/png'
import { copy } from '../content/copy'
import { useEditorStore } from '../stores/editor'
import { useUiStore } from '../stores/ui'
import type { Metrics, Scene } from '../core/svg/types'

export function useExport(getSvg: () => Promise<string>, getScene: () => Scene, getMetrics: () => Metrics) {
  const ui = useUiStore()
  const editor = useEditorStore()

  async function run(task: () => Promise<void>, done: string) {
    if (ui.exporting) return
    ui.exporting = true
    try {
      await task()
      ui.announce(done)
    } catch {
      ui.announce(copy.status.exportFailed)
    } finally {
      ui.exporting = false
    }
  }

  async function exportPng(scale: 2 | 3) {
    await run(async () => {
      const svg = await getSvg()
      const m = getMetrics()
      const result = await svgToPng(svg, m.width, m.height, scale)
      if (result.lowered) ui.announce(copy.status.tooWide)
      downloadBlob(result.blob, exportFilename(editor.resolvedLanguage, 'png'))
    }, copy.status.pngDone)
  }

  async function exportSvg() {
    await run(async () => {
      const svg = await getSvg()
      downloadText(svg, exportFilename(editor.resolvedLanguage, 'svg'))
    }, copy.status.svgDone)
  }

  async function copyImage() {
    if (!canCopyImage()) {
      ui.announce(copy.status.clipboardBlocked)
      return
    }
    ui.exporting = true
    try {
      const promise = (async () => {
        const svg = await getSvg()
        const m = getMetrics()
        const result = await svgToPng(svg, m.width, m.height, 2)
        return result.blob
      })()
      await copyImageBlob(promise)
      ui.announce(copy.status.imageCopied)
    } catch {
      ui.announce(copy.status.clipboardBlocked)
    } finally {
      ui.exporting = false
    }
  }

  async function copyLink() {
    try {
      await copyText(window.location.href)
      ui.announce(copy.status.linkCopied)
    } catch {
      ui.announce(copy.status.clipboardBlocked)
    }
  }

  void getScene
  return { exportPng, exportSvg, copyImage, copyLink, canCopyImage }
}
