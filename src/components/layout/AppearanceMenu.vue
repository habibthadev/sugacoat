<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from 'reka-ui'
import { computed } from 'vue'
import IconCheck from '~icons/solar/check-circle-linear'
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconMoon from '~icons/solar/moon-linear'
import IconMonitor from '~icons/solar/monitor-linear'
import IconSun from '~icons/solar/sun-linear'
import { copy } from '../../content/copy'
import { useAppTheme } from '../../composables/useAppTheme'
import { useUiStore } from '../../stores/ui'
import type { AppTheme } from '../../stores/ui'

const ui = useUiStore()
const { setTheme } = useAppTheme()

const options: { value: AppTheme; label: string; icon: typeof IconSun }[] = [
  { value: 'light', label: copy.header.themeLight, icon: IconSun },
  { value: 'dark', label: copy.header.themeDark, icon: IconMoon },
  { value: 'system', label: copy.header.themeSystem, icon: IconMonitor },
]

const fallback: { value: AppTheme; label: string; icon: typeof IconSun } = {
  value: 'system',
  label: copy.header.themeSystem,
  icon: IconMonitor,
}
const current = computed(() => options.find((o) => o.value === ui.appTheme) ?? fallback)
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <button
        type="button"
        class="appearance-btn"
        :aria-label="copy.header.theme"
        :title="copy.header.theme"
      >
        <component :is="current.icon" aria-hidden="true" />
        <span class="appearance-label">{{ current.label }}</span>
        <IconChevron class="appearance-chevron" aria-hidden="true" />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="appearance-menu" :side-offset="8" align="end">
        <DropdownMenuItem
          v-for="option in options"
          :key="option.value"
          class="appearance-item"
          @select="setTheme(option.value)"
        >
          <component :is="option.icon" aria-hidden="true" />
          <span>{{ option.label }}</span>
          <IconCheck v-if="option.value === ui.appTheme" class="appearance-check" aria-hidden="true" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<style lang="scss" scoped>
.appearance-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: var(--control-h);
  padding: 0 12px;
  border-radius: var(--radius-pill);
  color: var(--ink-soft);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1;
  transition:
    transform var(--dur-press) var(--ease-out),
    background var(--dur-hover) var(--ease-out),
    color var(--dur-hover) var(--ease-out);
}

.appearance-btn:active {
  transform: scale(0.96);
}

.appearance-btn svg {
  width: 18px;
  height: 18px;
  flex: none;
}

.appearance-chevron {
  width: 13px !important;
  height: 13px !important;
  opacity: 0.6;
}

@media (hover: hover) and (pointer: fine) {
  .appearance-btn:hover {
    background: var(--control-hover);
    color: var(--ink);
  }
}

@media (max-width: 899px) {
  .appearance-label,
  .appearance-chevron {
    display: none;
  }

  .appearance-btn {
    padding: 0 10px;
  }
}

@media (pointer: coarse) {
  .appearance-btn {
    min-width: 44px;
    height: 44px;
    justify-content: center;
  }
}
</style>

<style lang="scss">
.appearance-menu {
  z-index: 65;
  min-width: 180px;
  padding: 6px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-menu);
  transform-origin: var(--reka-dropdown-menu-content-transform-origin, top right);
  animation: picker-in var(--dur-popover) var(--ease-out);
}

.appearance-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  color: var(--ink);
  cursor: pointer;
  outline: none;
  transition: background var(--dur-hover) var(--ease-out);
}

.appearance-item svg {
  width: 18px;
  height: 18px;
  color: var(--ink-muted);
  flex: none;
}

.appearance-item[data-highlighted] {
  background: var(--control-hover);
}

.appearance-check {
  margin-left: auto;
  color: var(--accent) !important;
}
</style>
