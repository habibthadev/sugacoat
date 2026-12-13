<script setup lang="ts">
import IconWand from '~icons/solar/magic-wand-linear'
import { copy } from '../../content/copy'
import { formatCode } from '../../core/format/format'
import { useEditorStore } from '../../stores/editor'
import { useUiStore } from '../../stores/ui'

defineProps<{ compact?: boolean }>()
const editor = useEditorStore()
const ui = useUiStore()

function format() {
  editor.code = formatCode(editor.code, editor.resolvedLanguage)
  ui.announce(copy.status.formatted)
}
</script>

<template>
  <button
    type="button"
    class="control-trigger format-btn"
    :aria-label="copy.controls.format"
    :title="copy.controls.format"
    @click="format"
  >
    <IconWand aria-hidden="true" />
  </button>
</template>

<style lang="scss" scoped>
.format-btn {
  transition:
    transform var(--dur-press) var(--ease-out),
    background var(--dur-hover) var(--ease-out);
}

.format-btn:active {
  transform: scale(0.96);
}
</style>
