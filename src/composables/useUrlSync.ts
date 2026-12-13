import { watch } from 'vue'
import { decodeState, encodeState } from '../core/url/state'
import type { AppearanceState } from '../core/url/state'
import { useAppearanceStore } from '../stores/appearance'
import { useEditorStore } from '../stores/editor'

export function readHashState(): boolean {
  const decoded = decodeState(window.location.hash)
  if (!decoded) return false
  const appearance = useAppearanceStore()
  const editor = useEditorStore()
  const s = decoded.state
  appearance.themeId = s.themeId
  appearance.darkMode = s.darkMode
  appearance.fontSize = s.fontSize
  appearance.padding = s.padding
  appearance.lineNumbers = s.lineNumbers
  appearance.windowChrome = s.windowChrome
  appearance.background = s.background
  editor.languageChoice = s.languageChoice
  editor.title = s.title.startsWith('index.') ? '' : s.title
  if (decoded.code) editor.code = decoded.code
  return true
}

export function useUrlSync() {
  const appearance = useAppearanceStore()
  const editor = useEditorStore()
  let timer: number | undefined

  function snapshot(): AppearanceState {
    return {
      themeId: appearance.themeId,
      background: appearance.background,
      padding: appearance.padding,
      fontSize: appearance.fontSize,
      darkMode: appearance.darkMode,
      lineNumbers: appearance.lineNumbers,
      windowChrome: appearance.windowChrome,
      languageChoice: editor.languageChoice,
      title: editor.displayTitle,
    }
  }

  watch(
    [
      () => appearance.themeId,
      () => appearance.background,
      () => appearance.padding,
      () => appearance.fontSize,
      () => appearance.darkMode,
      () => appearance.lineNumbers,
      () => appearance.windowChrome,
      () => editor.languageChoice,
      () => editor.displayTitle,
      () => editor.code,
    ],
    () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const hash = encodeState(snapshot(), editor.code)
        window.history.replaceState(null, '', `#${hash}`)
      }, 300)
    },
  )
}
