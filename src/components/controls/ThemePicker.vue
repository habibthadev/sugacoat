<script setup lang="ts">
import IconCheck from '~icons/solar/check-circle-linear'
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconPalette from '~icons/solar/palette-linear'
import { computed } from 'vue'
import { copy } from '../../content/copy'
import { THEMES } from '../../core/themes/index'
import type { CodeTheme } from '../../core/themes/types'
import { useAppearanceStore } from '../../stores/appearance'
import PickerShell from '../ui/PickerShell.vue'

defineProps<{ compact?: boolean }>()
const appearance = useAppearanceStore()
const current = computed(() => appearance.theme)

function previewBg(theme: CodeTheme) {
  return theme.bg
}
</script>

<template>
  <PickerShell :title="copy.controls.theme" wide>
    <template #trigger>
      <button type="button" class="control-trigger" :aria-label="copy.controls.theme">
        <span class="trigger-swatch" :style="{ background: current.bg }" aria-hidden="true">
          <span class="swatch-line" :style="{ background: current.keyword }" />
          <span class="swatch-line short" :style="{ background: current.string }" />
        </span>
        <template v-if="!compact">
          <IconPalette aria-hidden="true" />
          <span>{{ copy.controls.theme }}</span>
          <span class="trigger-value">{{ current.label }}</span>
          <IconChevron class="trigger-chevron" aria-hidden="true" />
        </template>
      </button>
    </template>
    <div class="theme-grid" role="radiogroup" :aria-label="copy.controls.theme">
      <button
        v-for="theme in THEMES"
        :key="theme.id"
        type="button"
        role="radio"
        class="theme-card"
        :class="{ 'is-selected': theme.id === appearance.themeId }"
        :aria-checked="theme.id === appearance.themeId"
        :aria-label="theme.label"
        @click="appearance.setTheme(theme.id)"
      >
        <span class="theme-preview" :style="{ background: previewBg(theme) }">
          <span class="preview-line w60" :style="{ background: theme.keyword }" />
          <span class="preview-line w85" :style="{ background: theme.identifier }" />
          <span class="preview-line w45" :style="{ background: theme.string }" />
          <IconCheck v-if="theme.id === appearance.themeId" class="theme-check" aria-hidden="true" />
        </span>
        <span class="theme-label">{{ theme.label }}</span>
      </button>
    </div>
  </PickerShell>
</template>

<style lang="scss" scoped>
.trigger-swatch {
  position: relative;
  width: 22px;
  height: 22px;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.35);
  overflow: hidden;
  flex: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  padding: 0 5px;
}

.swatch-line {
  display: block;
  height: 3px;
  border-radius: 2px;
  width: 100%;
}

.swatch-line.short {
  width: 60%;
}

.theme-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.theme-card {
  text-align: left;
  border-radius: var(--radius-lg);
  padding: 6px;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out), box-shadow var(--dur-hover) var(--ease-out);
}

.theme-card:active {
  transform: scale(0.97);
}

.theme-card.is-selected {
  background: var(--accent-tint);
}

.theme-preview {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  height: 38px;
  padding: 0 12px;
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.22);
  overflow: hidden;
}

.preview-line {
  display: block;
  height: 4px;
  border-radius: 3px;
}

.w60 { width: 60%; }
.w85 { width: 85%; }
.w45 { width: 45%; }

.theme-check {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 18px;
  height: 18px;
  color: var(--accent);
  background: var(--surface);
  border-radius: 50%;
}

.theme-label {
  display: block;
  padding: 7px 4px 2px;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--ink);
}

@media (hover: hover) and (pointer: fine) {
  .theme-card:hover {
    background: var(--control-hover);
  }

  .theme-card.is-selected:hover {
    background: var(--accent-tint);
  }
}
</style>
