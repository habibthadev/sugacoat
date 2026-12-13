<script setup lang="ts">
import IconCheck from '~icons/solar/check-circle-linear'
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconSearch from '~icons/solar/magnifer-linear'
import { computed, ref } from 'vue'
import { copy } from '../../content/copy'
import { LANGUAGE_OPTIONS, languageLabel } from '../../core/highlight/languages'
import type { LanguageChoice } from '../../core/url/state'
import { useEditorStore } from '../../stores/editor'
import PickerShell from '../ui/PickerShell.vue'
import LanguageIcon from '../ui/LanguageIcon.vue'

defineProps<{ compact?: boolean }>()
const editor = useEditorStore()
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return LANGUAGE_OPTIONS
  return LANGUAGE_OPTIONS.filter((o) => o.search.includes(q))
})

const triggerValue = computed(() => {
  if (editor.languageChoice === 'auto') {
    return `${copy.controls.auto} (${languageLabel(editor.detectedLanguage)})`
  }
  return languageLabel(editor.languageChoice)
})

function select(choice: LanguageChoice) {
  editor.languageChoice = choice
  query.value = ''
}
</script>

<template>
  <PickerShell :title="copy.controls.language">
    <template #trigger>
      <button type="button" class="control-trigger" :aria-label="copy.controls.language">
        <LanguageIcon :language="editor.resolvedLanguage" :size="18" />
        <template v-if="!compact">
          <span>{{ copy.controls.language }}</span>
          <span class="trigger-value">{{ triggerValue }}</span>
          <IconChevron class="trigger-chevron" aria-hidden="true" />
        </template>
      </button>
    </template>
    <div class="lang-picker">
      <div class="search-row">
        <IconSearch class="search-icon" aria-hidden="true" />
        <input
          v-model="query"
          class="search-input"
          type="search"
          :placeholder="copy.controls.searchLanguage"
          :aria-label="copy.controls.searchLanguage"
          autocomplete="off"
          spellcheck="false"
        />
      </div>
      <div class="lang-list" role="listbox" :aria-label="copy.controls.language">
        <button
          type="button"
          role="option"
          class="lang-item"
          :class="{ 'is-selected': editor.languageChoice === 'auto' }"
          :aria-selected="editor.languageChoice === 'auto'"
          @click="select('auto')"
        >
          <span class="lang-main">
            <span class="lang-name-row">
              <LanguageIcon :language="editor.detectedLanguage" :size="20" />
              <span>{{ copy.controls.auto }}</span>
            </span>
            <span class="lang-sub">{{ languageLabel(editor.detectedLanguage) }} {{ copy.controls.detected }}</span>
          </span>
          <IconCheck v-if="editor.languageChoice === 'auto'" class="lang-check" aria-hidden="true" />
        </button>
        <button
          v-for="option in filtered"
          :key="option.id"
          type="button"
          role="option"
          class="lang-item"
          :class="{ 'is-selected': editor.languageChoice === option.id }"
          :aria-selected="editor.languageChoice === option.id"
          @click="select(option.id)"
        >
          <span class="lang-main">
            <span class="lang-name-row">
              <LanguageIcon :language="option.id" :size="20" />
              <span>{{ option.label }}</span>
            </span>
            <span class="lang-sub">{{ option.id }}</span>
          </span>
          <IconCheck v-if="editor.languageChoice === option.id" class="lang-check" aria-hidden="true" />
        </button>
        <p v-if="!filtered.length" class="lang-empty">{{ copy.controls.noLanguage }}</p>
      </div>
    </div>
  </PickerShell>
</template>

<style lang="scss" scoped>
.lang-picker {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}

.search-row {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 11px;
  width: 17px;
  height: 17px;
  color: var(--ink-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 40px;
  padding: 0 12px 0 36px;
  border-radius: var(--radius-md);
  border: 1px solid var(--hair-strong);
  background: var(--surface-sunken);
  color: var(--ink);
  font-size: var(--text-base);
  transition: background var(--dur-hover) var(--ease-out), border-color var(--dur-hover) var(--ease-out);
}

.search-input::placeholder {
  color: var(--ink-muted);
}

.lang-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(46vh, 360px);
  overflow: auto;
  scrollbar-width: none;
  margin: 0 -4px;
  padding: 0 4px;
}

.lang-list::-webkit-scrollbar {
  display: none;
}

.lang-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 7px 10px;
  border-radius: var(--radius-md);
  text-align: left;
  font-size: var(--text-base);
  color: var(--ink);
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out);
}

.lang-item:active { transform: scale(0.98); }
.lang-item.is-selected { background: var(--accent-tint); }
.lang-item.is-selected .lang-main > span:first-child { font-weight: 600; }

.lang-main {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
}

.lang-name-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}


.lang-sub {
  font-size: var(--text-xs);
  color: var(--ink-muted);
  font-weight: 400;
}

.lang-check {
  width: 19px;
  height: 19px;
  color: var(--accent);
  flex: none;
}

.lang-empty {
  margin: 12px 4px;
  font-size: var(--text-sm);
  color: var(--ink-muted);
}

@media (hover: hover) and (pointer: fine) {
  .lang-item:hover { background: var(--control-hover); }
  .lang-item.is-selected:hover { background: var(--accent-tint); }
  .search-input:hover { background: var(--surface); }
}

@media (pointer: coarse) {
  .lang-item { min-height: 48px; }
  .search-input { height: 44px; }
}
</style>
