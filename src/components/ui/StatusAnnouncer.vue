<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import IconCheck from '~icons/solar/check-circle-linear'
import { useUiStore } from '../../stores/ui'

const ui = useUiStore()
const visible = ref(false)
let timer: number | undefined

watch(
  () => ui.statusKey,
  () => {
    visible.value = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      visible.value = false
    }, 2600)
  },
)

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <div class="status-region">
    <p class="visually-hidden" aria-live="polite" role="status">{{ ui.status }}</p>
    <Transition name="status-toast">
      <p v-if="visible && ui.status" class="status-toast" role="status">
        <IconCheck class="status-toast-icon" aria-hidden="true" />
        <span>{{ ui.status }}</span>
      </p>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
.status-toast {
  position: fixed;
  bottom: 104px;
  left: 50%;
  z-index: 80;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: min(92vw, 520px);
  margin: 0;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  background: var(--btn-primary-bg);
  color: var(--btn-primary-fg);
  box-shadow: var(--shadow-menu);
  font-size: var(--text-sm);
  font-weight: 500;
  transform: translateX(-50%);
}

.status-toast-icon {
  flex: none;
  width: 18px;
  height: 18px;
}

.status-toast-enter-active {
  transition:
    transform var(--dur-popover) var(--ease-out),
    opacity var(--dur-popover) var(--ease-out);
}

.status-toast-leave-active {
  transition:
    transform var(--dur-press) var(--ease-out),
    opacity var(--dur-press) var(--ease-out);
}

.status-toast-enter-from,
.status-toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) scale(0.96) translateY(6px);
}

@media (max-width: 1179px) {
  .status-toast {
    bottom: calc(168px + env(safe-area-inset-bottom));
  }
}
</style>
