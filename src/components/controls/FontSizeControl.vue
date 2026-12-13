<script setup lang="ts">
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconLetter from '~icons/solar/letter-linear'
import { computed } from 'vue'
import { copy } from '../../content/copy'
import type { FontSize } from '../../core/svg/types'
import { useAppearanceStore } from '../../stores/appearance'
import PickerShell from '../ui/PickerShell.vue'

const props = defineProps<{ compact?: boolean; inline?: boolean }>()
const appearance = useAppearanceStore()
const options: FontSize[] = [12, 14, 16, 18, 20]
const current = computed(() => appearance.fontSize)
</script>

<template>
  <div v-if="inline" class="segmented" role="radiogroup" :aria-label="copy.controls.fontSize">
    <button
      v-for="option in options"
      :key="option"
      type="button"
      role="radio"
      class="seg-btn"
      :class="{ 'is-active': option === current }"
      :aria-checked="option === current"
      @click="appearance.fontSize = option"
    >
      <span>{{ option }}</span>
    </button>
  </div>
  <PickerShell v-else :title="copy.controls.fontSize">
    <template #trigger>
      <button type="button" class="control-trigger" :aria-label="copy.controls.fontSize">
        <IconLetter aria-hidden="true" />
        <template v-if="!props.compact">
          <span>{{ copy.controls.fontSize }}</span>
          <span class="trigger-value">{{ current }}</span>
          <IconChevron class="trigger-chevron" aria-hidden="true" />
        </template>
        <span v-else class="trigger-value">{{ current }}</span>
      </button>
    </template>
    <p class="hint">{{ copy.controls.fontSizeHint }}</p>
    <div class="segmented wide" role="radiogroup" :aria-label="copy.controls.fontSize">
      <button
        v-for="option in options"
        :key="option"
        type="button"
        role="radio"
        class="seg-btn"
        :class="{ 'is-active': option === current }"
        :aria-checked="option === current"
        @click="appearance.fontSize = option"
      >
        <span>{{ option }}</span>
      </button>
    </div>
  </PickerShell>
</template>

<style lang="scss" scoped>
.hint {
  margin: 0 4px 10px;
  font-size: var(--text-sm);
  color: var(--ink-muted);
}

.segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: var(--radius-pill);
  background: var(--surface-sunken);
  box-shadow: inset 0 0 0 1px var(--hair);
}

.segmented.wide {
  display: flex;
  width: 100%;
}

.seg-btn {
  flex: 1;
  display: grid;
  place-items: center;
  min-width: 40px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  color: var(--ink-muted);
  font-size: var(--text-sm);
  font-weight: 500;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out), color var(--dur-hover) var(--ease-out);
}

.seg-btn:active { transform: scale(0.94); }
.seg-btn.is-active { background: var(--surface); color: var(--ink); font-weight: 600; box-shadow: var(--shadow-control); }

@media (hover: hover) and (pointer: fine) {
  .seg-btn:hover { color: var(--ink); }
}

@media (pointer: coarse) {
  .seg-btn { height: 40px; min-width: 44px; }
}
</style>
