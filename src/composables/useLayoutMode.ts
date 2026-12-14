import { useMediaQuery } from '@vueuse/core'
import { computed } from 'vue'

export function useLayoutMode() {
  const isDesktop = useMediaQuery('(min-width: 1180px)')
  const mode = computed(() => (isDesktop.value ? 'desktop' : 'mobile'))
  return { isDesktop, mode }
}
