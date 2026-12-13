<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { copy } from '../../content/copy'
import type { Metrics, Scene } from '../../core/svg/types'
import { useEditorStore } from '../../stores/editor'
import CodeEditor from './CodeEditor.vue'
import SceneView from './SceneView.vue'

const props = defineProps<{
  scene: Scene
  metrics: Metrics
  svg: string
}>()

const editor = useEditorStore()
const titleModel = computed({
  get: () => editor.displayTitle,
  set: (value: string) => editor.setTitle(value),
})
const frame = ref<HTMLDivElement | null>(null)
const scale = ref(1)
let observer: ResizeObserver | undefined

function measure() {
  if (!frame.value) return
  const w = frame.value.clientWidth
  if (w > 0) scale.value = w / props.metrics.width
}

onMounted(() => {
  observer = new ResizeObserver(measure)
  if (frame.value) observer.observe(frame.value)
  measure()
})

onBeforeUnmount(() => observer?.disconnect())

watch(() => props.metrics.width, () => {
  requestAnimationFrame(measure)
})

const frameStyle = computed(() => {
  const target = Math.min(Math.max(props.metrics.width, 340), 1080)
  return {
    width: `min(${target}px, 100%)`,
    maxWidth: 'none',
    aspectRatio: `${props.metrics.width} / ${props.metrics.height}`,
  }
})

const titleStyle = computed(() => {
  const s = scale.value || 1
  return {
    left: `${(props.metrics.panelX + 106) * s}px`,
    top: `${props.metrics.panelY * s}px`,
    height: `${props.metrics.chromeH * s}px`,
    fontSize: `${Math.max(11, 13 * s)}px`,
    color: 'transparent',
    caretColor: props.scene.theme.sign,
    '--title-placeholder': props.scene.theme.sign,
  }
})
</script>

<template>
  <section class="stage" :aria-label="copy.controls.region">
    <h1 class="visually-hidden">{{ copy.app.title }}</h1>
    <p class="visually-hidden">{{ copy.app.description }}</p>
    <div class="stage-scroll">
      <div ref="frame" class="scene-frame" :style="frameStyle">
        <SceneView :svg="svg" />
        <CodeEditor :scene="scene" :metrics="metrics" :scale="scale" />
        <input
          v-if="scene.windowChrome"
          v-model="titleModel"
          class="window-title-input"
          :style="titleStyle"
          type="text"
          :aria-label="copy.editor.titleLabel"
          :placeholder="editor.autoFilename"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          autocorrect="off"
        />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.stage {
  position: relative;
  flex: 1;
  min-height: 0;
  background: var(--page);
}

.stage-scroll {
  height: 100%;
  overflow: auto;
  display: grid;
  place-items: center;
  align-content: center;
  padding: 36px 20px 132px;
  overscroll-behavior: contain;
  scrollbar-width: none;
}

.stage-scroll::-webkit-scrollbar {
  display: none;
}

.scene-frame {
  position: relative;
  flex: none;
  margin: auto;
  border-radius: 4px;
  transition: width var(--dur-popover) var(--ease-out);
}

.window-title-input {
  position: absolute;
  width: 46%;
  border: 0;
  background: transparent;
  text-align: left;
  font-family: var(--font-ui);
  font-weight: 500;
  letter-spacing: -0.01em;
  padding: 0 8px 0 0;
}

.window-title-input::placeholder {
  color: var(--title-placeholder, #888888);
  opacity: 0.55;
}

@media (max-width: 899px) {
  .stage-scroll {
    padding: 20px 14px calc(162px + env(safe-area-inset-bottom));
    place-items: center;
    align-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scene-frame {
    transition: none;
  }
}
</style>
