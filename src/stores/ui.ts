import { defineStore } from 'pinia'
import { ref } from 'vue'

export type AppTheme = 'light' | 'dark' | 'system'

export const useUiStore = defineStore('ui', () => {
  const appTheme = ref<AppTheme>('system')
  const exporting = ref(false)
  const status = ref('')
  const statusKey = ref(0)

  function announce(message: string) {
    status.value = message
    statusKey.value += 1
  }

  return { appTheme, exporting, status, statusKey, announce }
})
