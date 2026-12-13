import { useMediaQuery } from '@vueuse/core'
import { watch } from 'vue'
import { useUiStore } from '../stores/ui'
import type { AppTheme } from '../stores/ui'

function apply(choice: AppTheme, systemDark: boolean) {
  const dark = choice === 'dark' || (choice === 'system' && systemDark)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  try {
    localStorage.setItem('sugacoat.theme', choice)
  } catch {
    return
  }
}

export function useAppTheme() {
  const ui = useUiStore()
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  try {
    const saved = localStorage.getItem('sugacoat.theme')
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      ui.appTheme = saved
    }
  } catch {
    ui.appTheme = 'system'
  }

  watch([() => ui.appTheme, prefersDark], ([choice, dark]) => apply(choice, dark), {
    immediate: true,
  })

  function setTheme(choice: AppTheme) {
    ui.appTheme = choice
  }

  return { setTheme }
}
