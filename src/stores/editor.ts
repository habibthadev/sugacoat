import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { detectLanguage } from '../core/highlight/detect'
import { defaultFilename } from '../core/highlight/languages'
import type { LanguageChoice } from '../core/url/state'
import type { LanguageName } from 'sugar-high'

export const DEFAULT_CODE = `import { highlight } from 'sugar-high'

const code = highlight(source, { lang: 'typescript' })

export function shareSnippet(title: string) {
  return title.trim()
}`

export const useEditorStore = defineStore('editor', () => {
  const code = ref(DEFAULT_CODE)
  const languageChoice = ref<LanguageChoice>('auto')
  const title = ref('')

  const detectedLanguage = computed<LanguageName>(() => detectLanguage(code.value))
  const resolvedLanguage = computed<LanguageName>(() =>
    languageChoice.value === 'auto' ? detectedLanguage.value : languageChoice.value,
  )
  const autoFilename = computed(() => defaultFilename(resolvedLanguage.value))
  const displayTitle = computed(() => title.value.trim() || autoFilename.value)

  function setCode(value: string) {
    code.value = value
  }

  function setTitle(value: string) {
    title.value = value.trim() === autoFilename.value ? '' : value
  }

  return {
    code,
    languageChoice,
    title,
    displayTitle,
    autoFilename,
    detectedLanguage,
    resolvedLanguage,
    setCode,
    setTitle,
  }
})
