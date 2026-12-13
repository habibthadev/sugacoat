<script setup lang="ts">
import IconCheck from '~icons/solar/check-circle-linear'
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconLayers from '~icons/solar/layers-linear'
import { computed } from 'vue'
import { copy } from '../../content/copy'
import { GRADIENTS } from '../../core/backgrounds/gradients'
import type { BackgroundSpec } from '../../core/backgrounds/types'
import { SOLID_COLORS } from '../../core/backgrounds/types'
import { WALLPAPERS } from '../../core/backgrounds/wallpapers'
import { useAppearanceStore } from '../../stores/appearance'
import PickerShell from '../ui/PickerShell.vue'

defineProps<{ compact?: boolean }>()
const appearance = useAppearanceStore()

const currentLabel = computed(() => {
  const bg = appearance.background
  if (bg.kind === 'none') return copy.background.none
  if (bg.kind === 'solid') return copy.background.solid
  if (bg.kind === 'gradient') return GRADIENTS.find((g) => g.id === bg.id)?.label ?? bg.id
  return WALLPAPERS.find((w) => w.id === bg.id)?.label ?? bg.id
})

function isSelected(spec: BackgroundSpec): boolean {
  const bg = appearance.background
  if (spec.kind !== bg.kind) return false
  if (spec.kind === 'none') return true
  if (spec.kind === 'solid' && bg.kind === 'solid') return spec.color === bg.color
  if (spec.kind === 'gradient' && bg.kind === 'gradient') return spec.id === bg.id
  if (spec.kind === 'wallpaper' && bg.kind === 'wallpaper') return spec.id === bg.id
  return false
}

function gradientCss(stops: string[]): string {
  return `linear-gradient(135deg, ${stops.join(', ')})`
}
</script>

<template>
  <PickerShell :title="copy.controls.background" wide>
    <template #trigger>
      <button type="button" class="control-trigger" :aria-label="copy.controls.background">
        <IconLayers aria-hidden="true" />
        <template v-if="!compact">
          <span>{{ copy.controls.background }}</span>
          <span class="trigger-value">{{ currentLabel }}</span>
          <IconChevron class="trigger-chevron" aria-hidden="true" />
        </template>
      </button>
    </template>
    <div class="bg-sections">
      <div>
        <p class="bg-heading">{{ copy.background.none }}</p>
        <button
          type="button"
          class="none-tile"
          :class="{ 'is-selected': isSelected({ kind: 'none' }) }"
          :aria-pressed="isSelected({ kind: 'none' })"
          :aria-label="copy.background.none"
          @click="appearance.background = { kind: 'none' }"
        >
          <span class="none-sw" aria-hidden="true">
            <span class="none-slash" />
          </span>
          <span>{{ copy.background.none }}</span>
          <IconCheck v-if="isSelected({ kind: 'none' })" class="tile-check" aria-hidden="true" />
        </button>
      </div>
      <div>
        <p class="bg-heading">{{ copy.background.solid }}</p>
        <div class="swatch-row" role="group" :aria-label="copy.background.solid">
          <button
            v-for="solid in SOLID_COLORS"
            :key="solid.id"
            type="button"
            class="solid-swatch"
            :class="{ 'is-selected': isSelected({ kind: 'solid', color: solid.value }) }"
            :style="{ background: solid.value }"
            :aria-pressed="isSelected({ kind: 'solid', color: solid.value })"
            :aria-label="solid.label"
            :title="solid.label"
            @click="appearance.background = { kind: 'solid', color: solid.value }"
          />
        </div>
      </div>
      <div>
        <p class="bg-heading">{{ copy.background.gradients }}</p>
        <div class="grad-grid" role="group" :aria-label="copy.background.gradients">
          <button
            v-for="grad in GRADIENTS"
            :key="grad.id"
            type="button"
            class="grad-tile"
            :class="{ 'is-selected': isSelected({ kind: 'gradient', id: grad.id }) }"
            :style="{ background: gradientCss(grad.stops) }"
            :aria-pressed="isSelected({ kind: 'gradient', id: grad.id })"
            :aria-label="grad.label"
            @click="appearance.background = { kind: 'gradient', id: grad.id }"
          >
            <span class="grad-label">{{ grad.label }}</span>
            <IconCheck v-if="isSelected({ kind: 'gradient', id: grad.id })" class="tile-check" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div v-if="WALLPAPERS.length">
        <p class="bg-heading">{{ copy.background.wallpapers }}</p>
        <div class="grad-grid" role="group" :aria-label="copy.background.wallpapers">
          <button
            v-for="wp in WALLPAPERS"
            :key="wp.id"
            type="button"
            class="grad-tile"
            :class="{ 'is-selected': isSelected({ kind: 'wallpaper', id: wp.id }) }"
            :aria-pressed="isSelected({ kind: 'wallpaper', id: wp.id })"
            :aria-label="wp.label"
            @click="appearance.background = { kind: 'wallpaper', id: wp.id }"
          >
            <img class="wp-thumb" :src="wp.src" alt="" loading="lazy" decoding="async" />
            <span class="grad-label">{{ wp.label }}</span>
            <IconCheck v-if="isSelected({ kind: 'wallpaper', id: wp.id })" class="tile-check" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p v-else class="bg-empty">{{ copy.background.empty }}</p>
    </div>
  </PickerShell>
</template>

<style lang="scss" scoped>
.bg-sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bg-heading {
  margin: 0 0 8px;
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.none-tile {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px var(--hair-strong);
  font-size: var(--text-sm);
  font-weight: 500;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out), box-shadow var(--dur-hover) var(--ease-out);
}

.none-tile:active { transform: scale(0.98); }
.none-tile.is-selected { background: var(--accent-tint); }

.none-sw {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--surface-sunken);
  box-shadow: inset 0 0 0 1px var(--hair-strong);
  overflow: hidden;
  flex: none;
}

.none-slash {
  position: absolute;
  left: 4px;
  right: 4px;
  top: 50%;
  height: 2px;
  background: var(--danger);
  transform: rotate(-38deg);
  border-radius: 2px;
}

.swatch-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.solid-swatch {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.3), var(--shadow-control);
  transition: transform var(--dur-press) var(--ease-out), box-shadow var(--dur-hover) var(--ease-out);
}

.solid-swatch:active { transform: scale(0.92); }
.solid-swatch.is-selected { transform: scale(1.12); }

.grad-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.grad-tile {
  position: relative;
  height: 58px;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.18), var(--shadow-control);
  transition: transform var(--dur-press) var(--ease-out), box-shadow var(--dur-hover) var(--ease-out);
}

.grad-tile:active { transform: scale(0.96); }
.grad-tile.is-selected { transform: scale(0.97); }

.grad-label {
  position: absolute;
  left: 8px;
  bottom: 7px;
  font-size: var(--text-xs);
  font-weight: 600;
  color: #ffffff;
  text-shadow: 0 1px 6px rgb(0 0 0 / 0.45);
}

.tile-check {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 18px;
  height: 18px;
  color: var(--accent);
  background: var(--surface);
  border-radius: 50%;
}

.wp-thumb {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-empty {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--ink-muted);
}

@media (hover: hover) and (pointer: fine) {
  .none-tile:hover { background: var(--control-hover); }
  .grad-tile:hover { transform: translateY(-1px); }
}
</style>
