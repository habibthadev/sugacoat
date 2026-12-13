<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { copy } from '../../content/copy'
import type { Metrics, Scene } from '../../core/svg/types'
import { useEditorStore } from '../../stores/editor'

const props = defineProps<{
  scene: Scene
  metrics: Metrics
  scale: number
}>()

const editor = useEditorStore()
const textarea = ref<HTMLTextAreaElement | null>(null)

const editorStyle = computed(() => {
  const s = props.scale || 1
  const fs = props.scene.fontSize
  const lh = props.metrics.lineHeight
  const m = props.metrics
  const paddingTop = (m.panelPadTop + fs * 0.1 - (lh - fs) / 2) * s
  return {
    left: `${m.panelX * s}px`,
    top: `${m.panelY * s}px`,
    width: `${m.panelW * s}px`,
    height: `${m.panelH * s}px`,
    fontSize: `${fs * s}px`,
    lineHeight: `${lh * s}px`,
    paddingTop: `${Math.max(0, paddingTop)}px`,
    paddingBottom: '0px',
    paddingLeft: `${(m.panelPadX + m.gutter) * s}px`,
    paddingRight: `${m.panelPadX * s}px`,
    caretColor: props.scene.theme.identifier,
    '--editor-placeholder': props.scene.theme.sign,
  }
})

function indentSelection(outdent: boolean) {
  const el = textarea.value
  if (!el) return
  const { selectionStart, selectionEnd, value } = el
  const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1
  const selected = value.slice(lineStart, selectionEnd)
  const lines = selected.split('\n')
  const transformed = lines
    .map((line) => {
      if (outdent) return line.startsWith('  ') ? line.slice(2) : line.replace(/^\t/, '')
      return `  ${line}`
    })
    .join('\n')
  const next = value.slice(0, lineStart) + transformed + value.slice(selectionEnd)
  editor.code = next
  void nextTick(() => {
    el.focus()
    const delta = outdent ? -2 * lines.filter((l) => l.startsWith('  ') || l.startsWith('\t')).length : 2 * lines.length
    el.setSelectionRange(Math.max(lineStart, selectionStart + (outdent ? delta : 2)), selectionEnd + delta)
  })
}

function onKeydown(event: KeyboardEvent) {
  const mod = event.metaKey || event.ctrlKey
  if (!mod) return
  if (event.key === ']') {
    event.preventDefault()
    indentSelection(false)
  } else if (event.key === '[') {
    event.preventDefault()
    indentSelection(true)
  }
}
</script>

<template>
  <textarea
    ref="textarea"
    v-model="editor.code"
    class="code-editor"
    :style="editorStyle"
    :aria-label="copy.editor.label"
    :placeholder="copy.editor.placeholder"
    spellcheck="false"
    autocapitalize="off"
    autocomplete="off"
    autocorrect="off"
    wrap="off"
    :title="copy.help.shortcuts"
    @keydown="onKeydown"
  />
</template>

<style lang="scss" scoped>
.code-editor {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  resize: none;
  overflow: hidden;
  border: 0;
  background: transparent;
  color: transparent;
  font-family: var(--font-code);
  font-weight: 400;
  white-space: pre;
  tab-size: 2;
  letter-spacing: 0;
}

.code-editor::placeholder {
  color: var(--editor-placeholder, #888888);
  opacity: 0.65;
}

.code-editor::selection {
  background: var(--accent-ring);
  color: transparent;
}
</style>
