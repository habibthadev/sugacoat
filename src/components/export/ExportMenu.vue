<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from 'reka-ui'
import { computed, onMounted, ref } from 'vue'
import IconCheck from '~icons/solar/check-circle-linear'
import IconChevron from '~icons/solar/alt-arrow-down-linear'
import IconClipboard from '~icons/solar/clipboard-copy-linear'
import IconDownload from '~icons/solar/download-minimalistic-linear'
import IconImage from '~icons/solar/gallery-linear'
import IconLink from '~icons/solar/link-linear'
import IconText from '~icons/solar/document-text-linear'
import { copy } from '../../content/copy'
import { canCopyImage } from '../../core/export/clipboard'

const props = defineProps<{ exporting: boolean }>()
const emit = defineEmits<{
  exportPng: [scale: 2 | 3]
  exportSvg: []
  copyImage: []
  copyLink: []
}>()

const showCopyImage = ref(false)
const linkCopied = ref(false)
let timer: number | undefined

onMounted(() => {
  showCopyImage.value = canCopyImage()
})

const buttonLabel = computed(() => (props.exporting ? copy.export.working : copy.export.button))

function onCopyLink() {
  emit('copyLink')
  linkCopied.value = true
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    linkCopied.value = false
  }, 1600)
}
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <button
        type="button"
        class="export-btn"
        :aria-label="copy.export.menuLabel"
        :aria-busy="exporting"
        :disabled="exporting"
      >
        <span v-if="exporting" class="spinner" aria-hidden="true" />
        <IconDownload v-else aria-hidden="true" />
        <span class="export-label">{{ buttonLabel }}</span>
        <IconChevron class="chevron" aria-hidden="true" />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="export-menu" :side-offset="8" align="end">
        <DropdownMenuItem class="export-item" @select="emit('exportPng', 2)">
          <IconImage aria-hidden="true" />
          <span>{{ copy.export.png2 }}</span>
        </DropdownMenuItem>
        <DropdownMenuItem class="export-item" @select="emit('exportPng', 3)">
          <IconImage aria-hidden="true" />
          <span>{{ copy.export.png3 }}</span>
        </DropdownMenuItem>
        <DropdownMenuItem class="export-item" @select="emit('exportSvg')">
          <IconText aria-hidden="true" />
          <span>{{ copy.export.svg }}</span>
        </DropdownMenuItem>
        <DropdownMenuItem v-if="showCopyImage" class="export-item" @select="emit('copyImage')">
          <IconClipboard aria-hidden="true" />
          <span>{{ copy.export.copyImage }}</span>
        </DropdownMenuItem>
        <DropdownMenuItem class="export-item" @select="onCopyLink">
          <IconLink aria-hidden="true" />
          <span>{{ copy.export.copyLink }}</span>
          <span v-if="linkCopied" class="copied-badge">
            <IconCheck aria-hidden="true" />
            <span>{{ copy.export.copied }}</span>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<style lang="scss" scoped>
.export-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: var(--control-h);
  padding: 0 16px;
  border-radius: var(--radius-pill);
  background: var(--btn-primary-bg);
  color: var(--btn-primary-fg);
  font-size: var(--text-md);
  font-weight: 500;
  line-height: 1;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out), opacity var(--dur-hover) var(--ease-out);
}

.export-btn:active:not(:disabled) {
  transform: scale(0.97);
}

.export-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.export-btn svg {
  width: 18px;
  height: 18px;
}

.chevron {
  width: 14px !important;
  height: 14px !important;
  opacity: 0.75;
}

.spinner {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgb(255 255 255 / 0.35);
  border-top-color: currentColor;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (hover: hover) and (pointer: fine) {
  .export-btn:hover:not(:disabled) {
    background: var(--btn-primary-hover);
  }
}

@media (pointer: coarse) {
  .export-btn {
    height: 44px;
  }
}

@media (max-width: 899px) {
  .export-label,
  .chevron {
    display: none;
  }

  .export-btn {
    padding: 0 13px;
  }
}
</style>

<style lang="scss">
.export-menu {
  z-index: 65;
  min-width: 220px;
  padding: 6px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-menu);
  transform-origin: var(--reka-dropdown-menu-content-transform-origin, top right);
  animation: picker-in var(--dur-popover) var(--ease-out);
}

.export-item {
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

.export-item svg {
  width: 18px;
  height: 18px;
  color: var(--ink-muted);
  flex: none;
}

.export-item[data-highlighted] {
  background: var(--control-hover);
}

.copied-badge {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: var(--accent-tint);
  color: var(--accent);
  font-size: var(--text-xs);
  font-weight: 600;
  animation: badge-pop 220ms var(--ease-spring-soft);
}

.copied-badge svg {
  width: 14px !important;
  height: 14px !important;
  color: var(--accent) !important;
}

@keyframes badge-pop {
  from {
    opacity: 0;
    transform: scale(0.85);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

</style>
