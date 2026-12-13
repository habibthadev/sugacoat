<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { ref } from 'vue'
import { useLayoutMode } from '../../composables/useLayoutMode'

defineProps<{
  title: string
  wide?: boolean
}>()

const { isDesktop } = useLayoutMode()
const open = ref(false)

defineSlots<{
  trigger: (props: Record<string, unknown>) => unknown
  default: () => unknown
}>()
</script>

<template>
  <PopoverRoot v-if="isDesktop" v-model:open="open">
    <PopoverTrigger as-child>
      <slot name="trigger" v-bind="{ 'aria-expanded': open }" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        class="picker-popover"
        :class="{ 'picker-popover--wide': wide }"
        side="top"
        align="center"
        :side-offset="12"
      >
        <div class="picker-sheet-head">
          <span class="picker-sheet-title">{{ title }}</span>
          <PopoverClose class="picker-close" :aria-label="title">
            <span aria-hidden="true">×</span>
          </PopoverClose>
        </div>
        <slot />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
  <DialogRoot v-else v-model:open="open">
    <DialogTrigger as-child>
      <slot name="trigger" v-bind="{ 'aria-expanded': open }" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="sheet-overlay" />
      <DialogContent class="sheet-content" :class="{ 'sheet-content--wide': wide }">
        <div class="sheet-handle" aria-hidden="true" />
        <div class="picker-sheet-head">
          <DialogTitle class="picker-sheet-title">{{ title }}</DialogTitle>
          <DialogClose class="picker-close" :aria-label="title">
            <span aria-hidden="true">×</span>
          </DialogClose>
        </div>
        <DialogDescription class="visually-hidden">{{ title }}</DialogDescription>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style lang="scss">
.picker-popover {
  z-index: 60;
  width: min(340px, 92vw);
  max-height: min(70vh, 560px);
  overflow: auto;
  scrollbar-width: none;
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-menu);
  padding: 10px;
  transform-origin: var(--reka-popover-content-transform-origin, center bottom);
  animation: picker-in var(--dur-popover) var(--ease-out);
}

.picker-popover--wide {
  width: min(480px, 94vw);
}

.picker-popover::-webkit-scrollbar,
.sheet-content::-webkit-scrollbar {
  display: none;
}

.picker-sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 4px 10px;
}

.picker-sheet-title {
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: -0.005em;
  color: var(--ink);
}

.picker-close {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-pill);
  color: var(--ink-muted);
  font-size: 20px;
  line-height: 1;
  transition:
    transform var(--dur-press) var(--ease-out),
    background var(--dur-hover) var(--ease-out),
    color var(--dur-hover) var(--ease-out);
}

.picker-close:active {
  transform: scale(0.94);
}

@media (hover: hover) and (pointer: fine) {
  .picker-close:hover {
    background: var(--control-hover);
    color: var(--ink);
  }
}

.sheet-overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgb(0 0 0 / 0.42);
  animation: fade-in var(--dur-sheet) var(--ease-out);
}

.sheet-content {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 71;
  max-height: min(78dvh, 640px);
  overflow: auto;
  scrollbar-width: none;
  padding: 10px 14px calc(16px + env(safe-area-inset-bottom));
  background: var(--surface);
  border-radius: 20px 20px 0 0;
  box-shadow: var(--shadow-menu);
  animation: sheet-in var(--dur-sheet) var(--ease-drawer);
}

.sheet-handle {
  width: 36px;
  height: 4px;
  margin: 2px auto 10px;
  border-radius: var(--radius-pill);
  background: var(--hair-strong);
}

@keyframes picker-in {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(6px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes sheet-in {
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0);
  }
}

.control-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 11px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--control-border);
  background: var(--control-fill);
  box-shadow: var(--shadow-control);
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  transition:
    transform var(--dur-press) var(--ease-out),
    background var(--dur-hover) var(--ease-out);
}

.control-trigger:active {
  transform: scale(0.96);
}

.control-trigger svg {
  width: 17px;
  height: 17px;
  flex: none;
}

.control-trigger .trigger-value {
  color: var(--ink-muted);
  font-weight: 400;
}

.control-trigger .trigger-chevron {
  width: 13px;
  height: 13px;
  opacity: 0.6;
}

@media (hover: hover) and (pointer: fine) {
  .control-trigger:hover {
    background: var(--control-hover);
  }
}

@media (pointer: coarse) {
  .control-trigger {
    min-height: 44px;
    height: 44px;
    padding: 0 15px;
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
