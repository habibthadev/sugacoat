import { computed, onMounted, ref, watch } from 'vue'
import { resolveWallpaperSrc } from '../core/backgrounds/inline'
import { getWallpaper } from '../core/backgrounds/wallpapers'
import { buildSvg } from '../core/svg/build'
import { getFontCss } from '../core/svg/fonts'
import { computeMetrics, measureChar } from '../core/svg/metrics'
import type { Metrics, Scene } from '../core/svg/types'
import { useAppearanceStore } from '../stores/appearance'
import { useEditorStore } from '../stores/editor'

export function useScene() {
  const editor = useEditorStore()
  const appearance = useAppearanceStore()
  const charW = ref<number | null>(null)
  const fontCss = ref('')
  const wallpaperData = ref<string | undefined>(undefined)

  const scene = computed<Scene>(() => ({
    code: editor.code,
    language: editor.resolvedLanguage,
    theme: appearance.theme,
    fontSize: appearance.fontSize,
    padding: appearance.padding,
    lineNumbers: appearance.lineNumbers,
    windowChrome: appearance.windowChrome,
    title: editor.displayTitle,
    background: appearance.background,
    tabSize: 2,
  }))

  const effectiveScene = computed<Scene>(() => {
    const base = scene.value
    if (base.background.kind === 'wallpaper' && wallpaperData.value) {
      return { ...base, background: { ...base.background, src: wallpaperData.value } }
    }
    if (base.background.kind === 'wallpaper') {
      const wp = getWallpaper(base.background.id)
      if (wp) return { ...base, background: { ...base.background, src: wp.src } }
    }
    return base
  })

  const metrics = computed<Metrics>(() =>
    computeMetrics(effectiveScene.value, charW.value ?? effectiveScene.value.fontSize * 0.62),
  )

  const svg = computed(() => buildSvg(effectiveScene.value, metrics.value, fontCss.value))

  watch(
    () => appearance.fontSize,
    async (size) => {
      charW.value = await measureChar(size)
    },
    { immediate: true },
  )

  watch(
    () => appearance.background,
    async (bg) => {
      if (bg.kind !== 'wallpaper') {
        wallpaperData.value = undefined
        return
      }
      const wp = getWallpaper(bg.id)
      if (wp) wallpaperData.value = await resolveWallpaperSrc(wp.src)
    },
    { immediate: true },
  )

  onMounted(async () => {
    fontCss.value = await getFontCss()
    charW.value = await measureChar(appearance.fontSize)
  })

  async function exportSvg(): Promise<string> {
    if (!fontCss.value) fontCss.value = await getFontCss()
    const sc = effectiveScene.value
    if (sc.background.kind === 'wallpaper') {
      const wp = getWallpaper(sc.background.id)
      if (wp && !sc.background.src?.startsWith('data:')) {
        const src = await resolveWallpaperSrc(wp.src)
        return buildSvg({ ...sc, background: { ...sc.background, src } }, metrics.value, fontCss.value)
      }
    }
    return buildSvg(sc, metrics.value, fontCss.value)
  }

  return { scene: effectiveScene, metrics, svg, exportSvg }
}
