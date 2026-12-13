<script setup lang="ts">
import { APP_NAME, copy } from '../../content/copy'
import AppearanceMenu from './AppearanceMenu.vue'
import ExportMenu from '../export/ExportMenu.vue'

defineProps<{ exporting: boolean }>()
const emit = defineEmits<{
  exportPng: [scale: 2 | 3]
  exportSvg: []
  copyImage: []
  copyLink: []
}>()

function onExportPng(scale: 2 | 3) {
  emit('exportPng', scale)
}
</script>

<template>
  <header class="app-header">
    <div class="header-left">
      <a class="brand" href="#" :aria-label="copy.header.mark" @click.prevent>
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="18" height="18" fill="none">
            <path
              d="M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path d="M5 9.5 16 16l11-6.5M16 16v13" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          </svg>
        </span>
        <span class="brand-name">{{ APP_NAME }}</span>
      </a>
    </div>
    <div class="header-right">
      <AppearanceMenu />
      <ExportMenu
        :exporting="exporting"
        @export-png="onExportPng"
        @export-svg="$emit('exportSvg')"
        @copy-image="$emit('copyImage')"
        @copy-link="$emit('copyLink')"
      />
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  position: relative;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 56px;
  padding: 0 16px;
  border-bottom: 1px solid var(--hair);
  background: var(--page);
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  color: var(--ink);
  text-decoration: none;
  border-radius: var(--radius-pill);
  padding: 4px 10px 4px 4px;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out);
}

.brand:active {
  transform: scale(0.97);
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  color: var(--ink);
}

.brand-name {
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  .brand:hover {
    background: var(--control-hover);
  }
}

@media (max-width: 899px) {
  .app-header {
    padding: 0 10px;
  }
}

</style>
