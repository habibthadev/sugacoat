import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { BackgroundSpec } from '../core/backgrounds/types'
import type { FontSize, PaddingSize } from '../core/svg/types'
import { getTheme } from '../core/themes/index'
import { pairedTheme } from '../core/themes/pairs'
import type { ThemeId } from '../core/themes/types'

export const useAppearanceStore = defineStore('appearance', () => {
  const themeId = ref<ThemeId>('vercel-dark')
  const darkMode = ref(true)
  const fontSize = ref<FontSize>(14)
  const padding = ref<PaddingSize>(64)
  const lineNumbers = ref(false)
  const windowChrome = ref(true)
  const background = ref<BackgroundSpec>({ kind: 'none' })

  const theme = computed(() => getTheme(themeId.value))

  function setTheme(id: ThemeId) {
    themeId.value = id
    darkMode.value = getTheme(id).appearance === 'dark'
  }

  function setDarkMode(dark: boolean) {
    darkMode.value = dark
    themeId.value = pairedTheme(themeId.value, dark)
  }

  return {
    themeId,
    darkMode,
    fontSize,
    padding,
    lineNumbers,
    windowChrome,
    background,
    theme,
    setTheme,
    setDarkMode,
  }
})
