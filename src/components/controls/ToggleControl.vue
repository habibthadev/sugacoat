<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { computed } from 'vue'

const props = defineProps<{
  label: string
  modelValue: boolean
}>()

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const checked = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})
</script>

<template>
  <div class="toggle-control">
    <button type="button" class="toggle-label" @click="checked = !checked">{{ label }}</button>
    <SwitchRoot v-model="checked" class="switch" :aria-label="label">
      <SwitchThumb class="switch-thumb" />
    </SwitchRoot>
  </div>
</template>

<style lang="scss" scoped>
.toggle-control {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 36px;
  padding: 0 6px 0 10px;
  border-radius: var(--radius-pill);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--ink);
  cursor: pointer;
  transition: transform var(--dur-press) var(--ease-out), background var(--dur-hover) var(--ease-out);
}

.toggle-control:active {
  transform: scale(0.96);
}

.toggle-label {
  white-space: nowrap;
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.switch {
  position: relative;
  flex: none;
  width: 40px;
  height: 24px;
  border-radius: var(--radius-pill);
  background: var(--hair-strong);
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.12);
  transition: background var(--dur-hover) var(--ease-out);
}

.switch[data-state='checked'] {
  background: var(--accent-fill);
}

.switch-thumb {
  display: block;
  width: 20px;
  height: 20px;
  margin: 2px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.25);
  transition: transform var(--dur-popover) var(--ease-out);
  transform: translateX(0);
}

.switch[data-state='checked'] .switch-thumb {
  transform: translateX(16px);
}

@media (hover: hover) and (pointer: fine) {
  .toggle-control:hover {
    background: var(--control-hover);
  }
}

@media (pointer: coarse) {
  .toggle-control {
    min-height: 44px;
    padding: 4px 8px 4px 12px;
  }

  .switch {
    width: 48px;
    height: 28px;
  }

  .switch-thumb {
    width: 24px;
    height: 24px;
  }

  .switch[data-state='checked'] .switch-thumb {
    transform: translateX(20px);
  }
}
</style>
