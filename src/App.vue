<script setup lang="ts">
import AppHeader from './components/layout/AppHeader.vue'
import Stage from './components/stage/Stage.vue'
import ControlBar from './components/controls/ControlBar.vue'
import StatusAnnouncer from './components/ui/StatusAnnouncer.vue'
import { copy } from './content/copy'
import { useExport } from './composables/useExport'
import { useScene } from './composables/useScene'
import { readHashState, useUrlSync } from './composables/useUrlSync'
import { useUiStore } from './stores/ui'

readHashState()
const ui = useUiStore()
const { scene, metrics, svg, exportSvg } = useScene()
useUrlSync()

const { exportPng, exportSvg: doExportSvg, copyImage, copyLink } = useExport(
  () => exportSvg(),
  () => scene.value,
  () => metrics.value,
)

</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#editor">{{ copy.app.skip }}</a>
    <AppHeader
      :exporting="ui.exporting"
      @export-png="exportPng"
      @export-svg="doExportSvg"
      @copy-image="copyImage"
      @copy-link="copyLink"
    />
    <main id="editor" class="app-main">
      <Stage :scene="scene" :metrics="metrics" :svg="svg" />
      <ControlBar />
    </main>
    <p class="visually-hidden">{{ copy.app.credit }}: {{ copy.app.description }}</p>
    <StatusAnnouncer />
  </div>
</template>

<style lang="scss" scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
  background: var(--page);
}

.app-main {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
</style>
