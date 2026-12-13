<script setup lang="ts">
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconWindow from '~icons/solar/window-frame-linear'
import { computed } from 'vue'
import { copy } from '../../content/copy'
import { useAppearanceStore } from '../../stores/appearance'
import { useEditorStore } from '../../stores/editor'
import PickerShell from '../ui/PickerShell.vue'
import LanguageIcon from '../ui/LanguageIcon.vue'
import ToggleControl from './ToggleControl.vue'

defineProps<{ compact?: boolean }>()
const appearance = useAppearanceStore()
const editor = useEditorStore()
const chrome = computed({
  get: () => appearance.windowChrome,
  set: (value: boolean) => {
    appearance.windowChrome = value
  },
})
const titleModel = computed({
  get: () => editor.displayTitle,
  set: (value: string) => editor.setTitle(value),
})
</script>

<template>
  <PickerShell :title="copy.controls.chrome">
    <template #trigger>
      <button type="button" class="control-trigger" :aria-label="copy.controls.chrome">
        <span class="window-dots" aria-hidden="true">
          <span class="dot dot-red" />
          <span class="dot dot-yellow" />
          <span class="dot dot-green" />
        </span>
        <template v-if="!compact">
          <span>{{ copy.controls.chrome }}</span>
          <IconWindow class="visually-hidden-icon" aria-hidden="true" />
          <IconChevron class="trigger-chevron" aria-hidden="true" />
        </template>
      </button>
    </template>
    <div class="window-body">
      <ToggleControl v-model="chrome" :label="copy.controls.showWindow" />
      <div class="title-field">
        <label class="title-label" for="window-title-input">{{ copy.controls.windowTitle }}</label>
        <div class="title-row">
          <LanguageIcon :language="editor.resolvedLanguage" :size="22" />
          <input
            id="window-title-input"
            v-model="titleModel"
            class="title-input"
            type="text"
            :placeholder="editor.autoFilename"
            :aria-label="copy.editor.titleLabel"
            autocomplete="off"
            spellcheck="false"
            autocapitalize="off"
          />
        </div>
      </div>
    </div>
  </PickerShell>
</template>

<style lang="scss" scoped>
.window-dots {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot-red { background: #ff5f57; }
.dot-yellow { background: #febc2e; }
.dot-green { background: #28c840; }

.visually-hidden-icon {
  display: none;
}

.window-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 2px 4px 4px;
}

.title-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title-label {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}


.title-input {
  flex: 1;
  min-width: 0;
  height: 40px;
  padding: 0 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--hair-strong);
  background: var(--surface-sunken);
  color: var(--ink);
  font-size: var(--text-base);
}

.title-input::placeholder {
  color: var(--ink-muted);
}
</style>
